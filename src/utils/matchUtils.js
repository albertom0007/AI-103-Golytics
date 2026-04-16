import matches from '../data/matches.json';

export function getMatchesByTeam(teamId) {
  return matches.filter(
    (m) => m.homeTeamId === teamId || m.awayTeamId === teamId
  );
}

export function generateInsight(stats) {
  if (stats.possession > 55 && stats.shotsOnTarget < 5) {
    return "Dominó el balón pero le faltó contundencia.";
  }

  if (stats.shotsOnTarget > 7) {
    return "Gran capacidad ofensiva durante el partido.";
  }

  return "Partido equilibrado sin un claro dominador.";
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('es-MX', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
