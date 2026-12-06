import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirije a login cuando se visita la página
  redirect('/login');
}