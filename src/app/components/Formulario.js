'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const registerSchema = loginSchema.extend({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .regex(/^[a-zA-Z0-9-]+$/, 'Usa solo letras (a-Z), números o -'),
});

const inputClass = 'bg-stone-100 border border-stone-300 rounded-lg px-3.5 py-2 text-slate-800';

export default function Formulario({ title, buttonText, isRegister = false }) {
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const schema = isRegister ? registerSchema : loginSchema;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      ...(isRegister ? { username: '' } : {}),
    },
  });

  async function onSubmit(values) {
    setServerError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: isRegister ? 'register' : 'login',
          ...values,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || 'No se pudo completar la operación');
        return;
      }

      router.push(`/user/${data.slug}`);
    } catch {
      setServerError('Error de red al contactar con /api/auth');
    }
  }

  return (
    <div className="w-full max-w-md bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-5">
      <h1 className="text-2xl font-bold text-slate-800 text-center">
        {title}
      </h1>

      {serverError && (
        <p className="text-sm text-rose-700 bg-rose-100 border border-rose-300 rounded-lg px-3.5 py-2">
          {serverError}
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        {/* En el caso de que sea un registro, se añade el campo del nombre */}
        {isRegister && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="username" className="text-sm font-medium text-slate-700">
              Nombre de usuario
            </label>
            <input
              type="text"
              id="username"
              {...register('username')}
              className={inputClass}
            />
            {errors.username && (
              <span className="text-xs text-rose-700">
                {errors.username.message}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Correo electrónico
          </label>
          <input
            type="email"
            id="email"
            {...register('email')}
            className={inputClass}
          />
          {errors.email && (
            <span className="text-xs text-rose-700">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            {...register('password')}
            className={inputClass}
          />
          {errors.password && (
            <span className="text-xs text-rose-700">
              {errors.password.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-stone-50 font-semibold py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
        >
          {isSubmitting ? 'Enviando...' : buttonText}
        </button>
      </form>
    </div>
  );
}