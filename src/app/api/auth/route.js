import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';

const API_URL = process.env.JSON_SERVER_URL || 'http://localhost:3001/users';

// z.literal exige que un dato coincida con un valor fijo y exacto
const loginSchema = z.object({
  mode: z.literal('login'),
  email: z.email('Correo electrónico no válido'),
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
  email: z.email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

// Para esto me ha ayudado la IA
// sirve para validar un objeto que puede tener distintas formas según el valor. Si mode === 'login', entonces guarda el esquema de login y, lo mismo para register
const authSchema = z.discriminatedUnion('mode', [loginSchema, registerSchema]);

// Función que trae la lista de usuarios, si no la tiene cacheada la trade de la base de datos y la guarda en caché con la etiqueta users
async function getCachedUsers() {
  const res = await fetch(API_URL, {
    cache: 'force-cache', // Guardamos en la caché todos los usuarios con la etiqueta users
    next: { tags: ['users'] },
  });

  if (!res.ok) {
    throw new Error('No se pudo conectar con json-server');
  }

  return res.json();
}

export async function POST(request) {
  try {
    // Deserializamos el cuerpo de la petición (de JSON a objeto JS)
    const body = await request.json();

    // Ayuda de IA para esto
    // Valida los datos recibidos en body contra tu esquema de Zod (authSchema) sin lanzar una excepción si algo falla
    const parsed = authSchema.safeParse(body);

    // Si al validar el body con Zod algo está mal, guarda en parsed.success = false
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Datos inválidos' },
        { status: 400 }
      );
    }

    const data = parsed.data; // Extrae y guarda los datos ya validados por Zod
    const users = await getCachedUsers(); // Obtenemos los usuarios
    console.log(data)
    // Modo login
    if (data.mode === 'login') {
      // find() recorre la lista en busca del primer elemento que cumpla la condición
      const found = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (!found) {
        return NextResponse.json(
          { error: 'Correo o contraseña incorrectos' },
          { status: 401 }
        );
      }

      return NextResponse.json({ slug: found.username });
    }

    // Modo register
    // Comprobamos que no exista ya un usuario con ese nombre o email
    const emailExists = users.some((u) => u.email === data.email);
    const usernameExists = users.some((u) => u.username === data.username);

    if (emailExists || usernameExists) {
      return NextResponse.json(
        { error: 'Ese correo o nombre de usuario ya existe' },
        { status: 409 }
      );
    }

    // Guardamos el usuario en la base de datos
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

    // Invalida la caché etiquetada como 'users' tras crear uno nuevo
    revalidateTag('users');

    // Devolvemos el slug del usuario creado (status 200 por defecto)
    return NextResponse.json({ slug: data.username });
  } catch {
    // En caso de un error desconocido devolvemos error interno en el servidor
    return NextResponse.json(
      { error: 'Error interno en el servidor' },
      { status: 500 }
    );
  }
}