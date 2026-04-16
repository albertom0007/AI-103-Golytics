import { useState, useRef, useEffect } from 'react';

export default function TeamSelector({ teams, onSelect, selectedTeam }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const filtered = teams.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(team) {
    setQuery(team.name);
    setIsOpen(false);
    onSelect(team);
  }

  function handleClear() {
    setQuery('');
    onSelect(null);
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mx-auto">
      <label className="block text-sm font-medium text-gray-600 mb-2">
        Selecciona un equipo
      </label>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            if (e.target.value === '') onSelect(null);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Buscar equipo..."
          className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0B6E4F] focus:border-transparent transition text-gray-800 placeholder-gray-400"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
          >
            ✕
          </button>
        )}
      </div>
      {isOpen && filtered.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
          {filtered.map((team) => (
            <li
              key={team.id}
              onClick={() => handleSelect(team)}
              className={`px-4 py-3 cursor-pointer transition hover:bg-[#0B6E4F]/10 ${
                selectedTeam?.id === team.id
                  ? 'bg-[#0B6E4F]/10 font-semibold text-[#0B6E4F]'
                  : 'text-gray-700'
              }`}
            >
              {team.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
