import Link from 'next/link';

export default function UserNotFound() {
  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-800">
          Usuario no encontrado
        </h1>
        <p className="text-sm text-rose-700 bg-rose-100 border border-rose-300 rounded-lg px-3.5 py-2">
          No existe ningún usuario con ese perfil.
        </p>
        <div className="flex justify-end pt-2">
          <Link
            href="/login"
            className="text-sm font-medium text-indigo-700 hover:underline"
          >
            Volver al inicio de sesión
          </Link>
        </div>
      </div>
    </div>
  );
}