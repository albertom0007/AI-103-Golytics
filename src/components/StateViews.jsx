export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-12 h-12 border-4 border-[#0B6E4F]/30 border-t-[#0B6E4F] rounded-full animate-spin" />
      <p className="text-gray-500 text-sm">Cargando partidos...</p>
    </div>
  );
}

export function EmptyState({ hasTeam }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <span className="text-5xl">{hasTeam ? '📭' : '⚽'}</span>
      <p className="text-gray-500 text-lg">
        {hasTeam
          ? 'No se encontraron partidos para este equipo.'
          : 'Selecciona un equipo para ver los partidos'}
      </p>
    </div>
  );
}
