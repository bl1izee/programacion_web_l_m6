import Link from 'next/link';

const API_URL = 'http://localhost:3001/users';

async function getUserBySlug(slug) {
  const res = await fetch(API_URL, {
    cache: 'force-cache',
    next: { tags: ['users'] },
  });

  if (!res.ok) return null;

  const users = await res.json();
  return users.find((u) => (u.username || u.slug) === slug) || null;
}

export default async function UserProfilePage({ params }) {
  const { slug } = await params;
  const user = await getUserBySlug(slug);

  return (
    <main className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-6">
        <header className="flex flex-col gap-1 border-b border-stone-300 pb-4">
          <h1 className="text-2xl font-bold text-slate-800">Perfil de @{slug}</h1>
          <p className="text-sm text-slate-600">
            Bienvenido a tu página personal.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-slate-800">
            Información de la cuenta
          </h2>

          {user ? (
            <ul className="flex flex-col gap-2 text-sm text-slate-700">
              <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
                <span className="font-medium">Usuario:</span>
                <span>{user.username}</span>
              </li>
              <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
                <span className="font-medium">Correo:</span>
                <span>{user.email}</span>
              </li>
              <li className="flex justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2">
                <span className="font-medium">Estado:</span>
                <span className="font-semibold text-teal-700">Activo</span>
              </li>
            </ul>
          ) : (
            <p className="text-sm text-rose-700 bg-rose-100 border border-rose-300 rounded-lg px-3.5 py-2">
              No se encontró ningún usuario con el slug &ldquo;{slug}&rdquo;.
            </p>
          )}
        </section>

        <footer className="flex justify-end pt-2">
          <Link
            href="/login"
            className="text-sm font-medium text-indigo-700 hover:underline"
          >
            Cerrar sesión
          </Link>
        </footer>
      </div>
    </main>
  );
}