import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCharacters, searchCharacters, filterCharactersByStatus } from '../services/api';

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchCharacters();
  }, [page]);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCharacters(page);
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err) {
      setError('Failed to load characters');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchCharacters();
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      const data = await searchCharacters(searchTerm);
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err) {
      setError('No characters found');
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterByStatus = async (status) => {
    setStatusFilter(status);
    if (!status) {
      fetchCharacters();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await filterCharactersByStatus(status);
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err) {
      setError('No characters found');
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ color: '#2B2B2B' }}>
        <div className="text-2xl">Loading characters...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ color: '#2B2B2B' }}>
      <div className="px-16 py-8">
        <h1 className="text-4xl font-bold mb-8" style={{ color: '#191970' }}>Characters</h1>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4" style={{ maxWidth: '1400px', margin: '0 auto 2rem auto' }}>
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              placeholder="Search characters by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 rounded border focus:outline-none"
              style={{ backgroundColor: '#FFF', color: '#2B2B2B', borderColor: '#191970' }}
            />
            <button
              type="submit"
              className="px-6 py-2 rounded transition hover:opacity-80"
              style={{ backgroundColor: '#191970', color: '#FFF' }}
            >
              Search
            </button>
          </form>

          {/* Status Filter */}
          <div className="flex gap-2 items-center">
            <span className="py-2" style={{ color: '#2B2B2B' }}>Filter by status:</span>
            <button
              onClick={() => handleFilterByStatus('')}
              className="px-4 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: !statusFilter ? '#191970' : '#E8E8E8',
                color: !statusFilter ? '#FFF' : '#2B2B2B'
              }}
            >
              All
            </button>
            <button
              onClick={() => handleFilterByStatus('alive')}
              className="px-4 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: statusFilter === 'alive' ? '#191970' : '#E8E8E8',
                color: statusFilter === 'alive' ? '#FFF' : '#2B2B2B'
              }}
            >
              Alive
            </button>
            <button
              onClick={() => handleFilterByStatus('dead')}
              className="px-4 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: statusFilter === 'dead' ? '#191970' : '#E8E8E8',
                color: statusFilter === 'dead' ? '#FFF' : '#2B2B2B'
              }}
            >
              Dead
            </button>
            <button
              onClick={() => handleFilterByStatus('unknown')}
              className="px-4 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: statusFilter === 'unknown' ? '#191970' : '#E8E8E8',
                color: statusFilter === 'unknown' ? '#FFF' : '#2B2B2B'
              }}
            >
              Unknown
            </button>
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-center mb-4">{error}</div>
        )}

  {/* Characters Grid */}
  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 px-4 justify-center" style={{ maxWidth: '1600px', margin: '0 auto' }}>
          {characters.map((character) => (
            <Link
              key={character.id}
              to={`/characters/${character.id}`}
              className="rounded-lg overflow-hidden hover:transform hover:scale-105 transition shadow-lg mx-auto"
              style={{ backgroundColor: '#FFF', width: '700px' }}
            >
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2" style={{ color: '#2B2B2B' }}>{character.name}</h3>
                <p className="text-sm" style={{ color: '#666' }}>
                  {character.species} - {character.status}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {info && (
          <div className="mt-8 flex justify-center gap-4 items-center">
            <button
              onClick={() => setPage(page - 1)}
              disabled={!info.prev}
              className="px-6 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: info.prev ? '#191970' : '#CCC',
                color: '#FFF',
                cursor: info.prev ? 'pointer' : 'not-allowed'
              }}
            >
              Previous
            </button>
            <span className="px-6 py-2" style={{ color: '#2B2B2B' }}>Page {page}</span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={!info.next}
              className="px-6 py-2 rounded transition hover:opacity-80"
              style={{ 
                backgroundColor: info.next ? '#191970' : '#CCC',
                color: '#FFF',
                cursor: info.next ? 'pointer' : 'not-allowed'
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Characters;