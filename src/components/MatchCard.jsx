import { formatDate } from '../utils/matchUtils';

export default function MatchCard({ match, onSelect, isSelected }) {
  const isFinished = match.status === 'FINISHED';

  return (
    <div
      onClick={() => isFinished && onSelect(isSelected ? null : match)}
      className={`bg-white rounded-2xl shadow-sm border transition-all duration-200 overflow-hidden ${
        isFinished
          ? 'cursor-pointer hover:shadow-md hover:border-[#0B6E4F]/40'
          : 'opacity-90'
      } ${isSelected ? 'ring-2 ring-[#0B6E4F] border-transparent' : 'border-gray-200'}`}
    >
      <div className="p-5">
        {/* Status badge */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              isFinished
                ? 'bg-green-100 text-green-700'
                : 'bg-amber-100 text-amber-700'
            }`}
          >
            {isFinished ? 'Finalizado' : 'Próximo'}
          </span>
          <span className="text-xs text-gray-400">{formatDate(match.date)}</span>
        </div>

        {/* Teams & score */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 text-right">
            <p className="font-bold text-gray-800 text-lg leading-tight">
              {match.homeTeam}
            </p>
          </div>

          {isFinished ? (
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2">
              <span className="text-2xl font-extrabold text-gray-900">
                {match.score.home}
              </span>
              <span className="text-gray-400 font-light">-</span>
              <span className="text-2xl font-extrabold text-gray-900">
                {match.score.away}
              </span>
            </div>
          ) : (
            <div className="bg-gray-100 rounded-xl px-4 py-2">
              <span className="text-sm font-medium text-gray-500">vs</span>
            </div>
          )}

          <div className="flex-1 text-left">
            <p className="font-bold text-gray-800 text-lg leading-tight">
              {match.awayTeam}
            </p>
          </div>
        </div>

        {/* Stadium */}
        <p className="text-center text-xs text-gray-400 mt-3">
          📍 {match.stadium}
        </p>

        {/* Click hint */}
        {isFinished && (
          <p className="text-center text-[10px] text-gray-300 mt-2">
            {isSelected ? 'Clic para cerrar detalles' : 'Clic para ver detalles'}
          </p>
        )}
      </div>
    </div>
  );
}
