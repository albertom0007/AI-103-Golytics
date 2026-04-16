import { useState, useEffect } from 'react';
import Header from './components/Header';
import TeamSelector from './components/TeamSelector';
import MatchList from './components/MatchList';
import { Loader, EmptyState } from './components/StateViews';
import { getMatchesByTeam } from './utils/matchUtils';
import teams from './data/teams.json';

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedTeam) {
      setMatches([]);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      setMatches(getMatchesByTeam(selectedTeam.id));
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [selectedTeam]);

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <TeamSelector
          teams={teams}
          onSelect={setSelectedTeam}
          selectedTeam={selectedTeam}
        />

        {loading ? (
          <Loader />
        ) : !selectedTeam ? (
          <EmptyState hasTeam={false} />
        ) : matches.length === 0 ? (
          <EmptyState hasTeam={true} />
        ) : (
          <MatchList matches={matches} />
        )}
      </main>

      <footer className="text-center py-6 text-xs text-gray-400">
        Golytics © 2026 · Liga MX · Datos simulados
      </footer>
    </div>
  );
}
