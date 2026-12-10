export default function Loading() {
  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-stone-50 border border-stone-300 rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <p className="text-lg font-semibold text-slate-800">
          Cargando perfil...
        </p>
      </div>
    </div>
  );
}