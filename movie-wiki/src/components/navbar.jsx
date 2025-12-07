import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="text-white shadow-lg" style={{ backgroundColor: '#191970' }}>
      <div className="px-16 py-4">
        <div className="flex justify-between items-center" style={{ maxWidth: '1800px', margin: '0 auto' }}>
          <Link to="/" className="text-2xl font-bold hover:opacity-80 transition">
        Rick and Morty Wiki
          </Link>
          <div className="flex gap-6">
            <Link to="/" className="hover:opacity-80 transition">
              Home
            </Link>
            <Link to="/characters" className="hover:opacity-80 transition">
              Characters
            </Link>
            <Link to="/episodes" className="hover:opacity-80 transition">
              Episodes
            </Link>
            <Link to="/locations" className="hover:opacity-80 transition">
              Locations
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;