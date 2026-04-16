import { useState } from 'react';
import MatchCard from './MatchCard';
import MatchDetails from './MatchDetails';

export default function MatchList({ matches }) {
  const [selected, setSelected] = useState(null);

  const finished = matches.filter((m) => m.status === 'FINISHED');
  const upcoming = matches.filter((m) => m.status === 'UPCOMING');

  return (
    <div className="space-y-8">
      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full" />
            Próximos partidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcoming.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                onSelect={() => {}}
                isSelected={false}
              />
            ))}
          </div>
        </section>
      )}

      {/* Finished */}
      {finished.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Partidos finalizados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {finished.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                onSelect={setSelected}
                isSelected={selected?.id === match.id}
              />
            ))}
          </div>
        </section>
      )}

      {/* Details panel */}
      {selected && (
        <section>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#0B6E4F] rounded-full" />
            Detalle del partido
          </h2>
          <MatchDetails match={selected} />
        </section>
      )}
    </div>
  );
}
