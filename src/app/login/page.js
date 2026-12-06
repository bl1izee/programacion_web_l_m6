import Link from 'next/link';
import Formulario from '../components/Formulario';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center gap-4">
      <Formulario title="Iniciar Sesión" buttonText="Entrar" />

      <p className="text-sm text-slate-700 flex gap-1">
        ¿No tienes cuenta?
        <Link href="/register" className="font-semibold text-blue-700 hover:underline">Regístrate aquí</Link>
      </p>
    </div>
  );
}