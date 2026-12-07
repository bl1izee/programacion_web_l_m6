'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.email('Correo electrónico no válido'),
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

const inputClass = 'bg-stone-100 border border-stone-300 rounded-lg px-3 py-2 text-slate-800';

export default function Formulario({ title, buttonText, isRegister = false }) {
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const schema = isRegister ? registerSchema : loginSchema;

  const {register, handleSubmit, formState: { errors, isSubmitting }} = 
  useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      ...(isRegister && { username: '' }), // Si es un registro añadimos el campo del nombre
    },
  });

  async function onSubmit(values) {
    setServerError(''); // Por cada envio reiniciamos los errores que habían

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

      // Si el servidor nos da error, lo guardamos
      if (!res.ok) {
        setServerError(data.error || 'No se pudo completar la operación');
        return;
      }

      // Al estar en lado del cliente, la IA me ha dicho que use push() en vez de redirect()
      router.push(`/user/${data.slug}`);
    } catch {
      // Si la api no responde, lo guardamos y mostramos
      setServerError('Error de red al contactar con /api/auth');
    }
  }

  return (
    <div className="w-full max-w-md bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-5">
      <h1 className="text-2xl font-bold text-slate-800 text-center">
        {title}
      </h1>

      {serverError && (
        <p className="text-sm text-rose-700 bg-rose-100 border border-rose-300 rounded-lg px-3 py-2">
          {serverError}
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* En el caso de que sea un registro, se añade el campo del nombre */}
        {isRegister && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="username" className="text-sm font-medium text-slate-700">
              Nombre de usuario
            </label>
            <input
              type="text"
              id="username"
              className={inputClass}
              {...register('username')}
            />
            {errors.username && (
              <p className="text-xs text-rose-700">
                {errors.username.message}
              </p>
            )}
          </div>
        )}

        {/* Campo de correo */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Correo electrónico
          </label>
          <input
            type="email"
            id="email"
            className={inputClass}
            {...register('email')}
          />
          {errors.email && (
            <p className="text-xs text-rose-700">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Campo de contraseña */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            className={inputClass}
            {...register('password')}
          />
          {errors.password && (
            <p className="text-xs text-rose-700">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Botón de enviar formulario */}
        <button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-stone-50 font-semibold py-2 px-4 rounded-lg">
          {isSubmitting ? 'Enviando...' : buttonText}
        </button>
      </form>
    </div>
  );
}