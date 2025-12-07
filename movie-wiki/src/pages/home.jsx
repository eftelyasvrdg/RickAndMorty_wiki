import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen" style={{ color: '#2B2B2B' }}>
      {/* Hero Section */}
      <div className="px-16 py-4 text-center">
        
  {/* Feature Cards */}
  <div className="grid md:grid-cols-3 gap-8 mt-12 justify-center mx-auto" style={{ maxWidth: '1200px' }}>
          <Link
            to="/characters"
            className="p-8 rounded-lg transition transform hover:scale-105 shadow-lg mx-auto"
            style={{ backgroundColor: '#E8E8E8', color: '#2B2B2B', width: '700px' }}
          >
            <div className="text-5xl mb-4">👽</div>
            <h2 className="text-2xl font-bold mb-2">Characters</h2>
            <p style={{ color: '#666' }}>
              Meet all the crazy characters from across the multiverse
            </p>
          </Link>

          <Link
            to="/episodes"
            className="p-8 rounded-lg transition transform hover:scale-105 shadow-lg mx-auto"
            style={{ backgroundColor: '#E8E8E8', color: '#2B2B2B', width: '700px' }}
          >
            <div className="text-5xl mb-4">📺</div>
            <h2 className="text-2xl font-bold mb-2">Episodes</h2>
            <p style={{ color: '#666' }}>
              Browse through all episodes and their details
            </p>
          </Link>

          <Link
            to="/locations"
            className="p-8 rounded-lg transition transform hover:scale-105 shadow-lg mx-auto"
            style={{ backgroundColor: '#E8E8E8', color: '#2B2B2B', width: '700px' }}
          >
            <div className="text-5xl mb-4">🌍</div>
            <h2 className="text-2xl font-bold mb-2">Locations</h2>
            <p style={{ color: '#666' }}>
              Explore different dimensions and planets
            </p>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 justify-center mx-auto" style={{ maxWidth: '1200px' }}>
          <div className="p-6 rounded-lg shadow-lg mx-auto" style={{ backgroundColor: '#E8E8E8', width: '700px' }}>
            <div className="text-4xl font-bold" style={{ color: '#191970' }}>826</div>
            <div style={{ color: '#666' }}>Characters</div>
          </div>
          <div className="p-6 rounded-lg shadow-lg mx-auto" style={{ backgroundColor: '#E8E8E8', width: '700px' }}>
            <div className="text-4xl font-bold" style={{ color: '#191970' }}>51</div>
            <div style={{ color: '#666' }}>Episodes</div>
          </div>
          <div className="p-6 rounded-lg shadow-lg mx-auto" style={{ backgroundColor: '#E8E8E8', width: '700px' }}>
            <div className="text-4xl font-bold" style={{ color: '#191970' }}>126</div>
            <div style={{ color: '#666' }}>Locations</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;