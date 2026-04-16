import { generateInsight } from '../utils/matchUtils';

function StatBar({ label, value, max = 100, suffix = '' }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-semibold text-gray-800">
          {value}{suffix}
        </span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#0B6E4F] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function MatchDetails({ match }) {
  if (!match || match.status !== 'FINISHED') return null;

  const { score, goals, stats, players } = match;
  const insight = generateInsight(stats);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden animate-in">
      {/* Scoreboard */}
      <div className="bg-gradient-to-r from-[#0B6E4F] to-[#0a5c43] text-white p-6">
        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <p className="text-lg font-bold">{match.homeTeam}</p>
          </div>
          <div className="flex items-center gap-3 bg-white/15 rounded-2xl px-6 py-3">
            <span className="text-4xl font-extrabold">{score.home}</span>
            <span className="text-xl text-white/60">-</span>
            <span className="text-4xl font-extrabold">{score.away}</span>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold">{match.awayTeam}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Goals */}
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            ⚽ Goles
          </h3>
          <div className="space-y-2">
            {goals.map((g, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2"
              >
                <span className="text-xs font-bold text-[#0B6E4F] bg-[#0B6E4F]/10 rounded-full w-8 h-8 flex items-center justify-center">
                  {g.minute}'
                </span>
                <span className="text-sm text-gray-700 font-medium">
                  {g.player}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            📊 Estadísticas
          </h3>
          <div className="grid gap-3">
            <StatBar label="Posesión" value={stats.possession} suffix="%" />
            <StatBar label="Tiros" value={stats.shots} max={25} />
            <StatBar label="Tiros a puerta" value={stats.shotsOnTarget} max={15} />
            <StatBar label="Faltas" value={stats.fouls} max={25} />
            <div className="flex gap-4 mt-1">
              <div className="flex items-center gap-2 text-sm">
                <span className="w-5 h-7 bg-yellow-400 rounded-sm inline-block" />
                <span className="text-gray-600">{stats.yellowCards}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="w-5 h-7 bg-red-500 rounded-sm inline-block" />
                <span className="text-gray-600">{stats.redCards}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Players */}
        <section>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            ⭐ Jugadores destacados
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl p-4 text-center">
              <p className="text-xs text-amber-600 font-medium mb-1">Mejor jugador</p>
              <p className="font-bold text-gray-800">{players.bestPlayer}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl p-4 text-center">
              <p className="text-xs text-green-600 font-medium mb-1">Goleador</p>
              <p className="font-bold text-gray-800">{players.scorer}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-4 text-center">
              <p className="text-xs text-blue-600 font-medium mb-1">Asistencia</p>
              <p className="font-bold text-gray-800">{players.assists}</p>
            </div>
          </div>
        </section>

        {/* Insight */}
        <section className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <div className="flex items-start gap-3">
            <span className="text-xl">🧠</span>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Insight automático
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">{insight}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
