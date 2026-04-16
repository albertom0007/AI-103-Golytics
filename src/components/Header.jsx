export default function Header() {
  return (
    <header className="bg-[#0B6E4F] text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">⚽</span>
          <h1 className="text-2xl font-bold tracking-tight">Golytics</h1>
        </div>
        <span className="text-sm text-green-200 hidden sm:block">
          Liga MX · Análisis de partidos
        </span>
      </div>
    </header>
  );
}
