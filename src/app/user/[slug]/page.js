import Link from 'next/link';
import { notFound } from 'next/navigation';

const API_URL = process.env.JSON_SERVER_URL || 'http://localhost:3001/users';

// Devuelve el usuario que coincida con el nombre del slug, para después imprimir sus datos
async function getUserBySlug(slug) {
  await new Promise((r) => setTimeout(r, 2000)); // Forzamos que tarde en cargar para ver el loading
  const res = await fetch(API_URL, {
    cache: 'force-cache',
    next: { tags: ['users'] },
  });

  if (!res.ok) return null;

  const users = await res.json();
  return users.find((u) => (u.username) === slug) || null;
}

export default async function UserProfilePage({ params }) {
  const { slug } = await params;
  const user = await getUserBySlug(slug);

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-stone-300 pb-4">
          <h1 className="text-2xl font-bold text-slate-800">Perfil de @{slug}</h1>
          <p className="text-sm text-slate-600">
            Bienvenido a tu página personal.
          </p>
        </div>

        <h2 className="text-lg font-semibold text-slate-800 -mb-2">
          Información de la cuenta
        </h2>

        <ul className="flex flex-col gap-2 text-sm text-slate-700">
          <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
            <p className="font-medium">Usuario:</p>
            <p>{user.username}</p>
          </li>
          <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
            <p className="font-medium">Correo:</p>
            <p>{user.email}</p>
          </li>
          <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
            <p className="font-medium">Contraseña:</p>
            <p>{user.password}</p>
          </li>
        </ul>

        <Link
          href="/login"
          className="self-end pt-2 text-sm font-medium text-indigo-700 hover:underline"
        >
          Cerrar sesión
        </Link>
      </div>
    </div>
    );
}