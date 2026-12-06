import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';

const API_URL = 'http://localhost:3001/users';

const loginSchema = z.object({
  mode: z.literal('login'),
  email: z.string().email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const registerSchema = z.object({
  mode: z.literal('register'),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .regex(/^[a-zA-Z0-9-]+$/, 'Usa solo letras (a-Z), números o -'),
  email: z.string().email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const authSchema = z.discriminatedUnion('mode', [loginSchema, registerSchema]);

async function getCachedUsers() {
  const res = await fetch(API_URL, {
    cache: 'force-cache',
    next: { tags: ['users'] },
  });

  if (!res.ok) {
    throw new Error('No se pudo conectar con json-server');
  }

  return res.json();
}

export async function GET() {
  try {
    const users = await getCachedUsers();
    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Error al obtener usuarios' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = authSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Datos inválidos',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const users = await getCachedUsers();

    if (data.mode === 'login') {
      const found = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (!found) {
        return NextResponse.json(
          { error: 'Correo o contraseña incorrectos' },
          { status: 401 }
        );
      }

      return NextResponse.json(
        { ok: true, slug: found.username || found.slug },
        { status: 200 }
      );
    }

    // Modo register
    const emailExists = users.some((u) => u.email === data.email);
    const usernameExists = users.some((u) => u.username === data.username);

    if (emailExists || usernameExists) {
      return NextResponse.json(
        { error: 'Ese correo o nombre de usuario ya existe' },
        { status: 409 }
      );
    }

    const createRes = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: data.username,
        email: data.email,
        password: data.password,
      }),
    });

    if (!createRes.ok) {
      return NextResponse.json(
        { error: 'Error al guardar el usuario en json-server' },
        { status: 500 }
      );
    }

    const createdUser = await createRes.json();

    // Invalida la caché etiquetada como 'users' tras crear uno nuevo
    revalidateTag('users');

    return NextResponse.json(
      { ok: true, slug: createdUser.username },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Error interno en el servidor' },
      { status: 500 }
    );
  }
}