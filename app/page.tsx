export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-blue-600">
          Portal do Estudante
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">
          Acesse o Portal da Faculdade
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Clique abaixo para ir diretamente ao dashboard do aluno e visualizar
          seus módulos institucionais, incluindo a carteirinha estudantil
          digital.
        </p>
      </div>
    </main>
  );
}
