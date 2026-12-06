import Link from 'next/link';
import Formulario from '../components/Formulario';

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4 gap-4">
      <Formulario
        title="Crear Cuenta"
        buttonText="Registrarse"
        isRegister={true}
      />

      <p className="text-sm text-slate-700 flex items-center gap-1">
        <span>¿Ya tienes cuenta?</span>
        <Link
          href="/login"
          className="font-semibold text-indigo-700 hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </main>
  );
}