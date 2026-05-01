import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export default function Home({ initialMovies, error }) {
  const [movies, setMovies] = useState(initialMovies || []);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [alert, setAlert] = useState(error ? { type: 'danger', message: error } : null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    setMovies(initialMovies || []);
  }, [initialMovies]);

  async function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) {
      setMovies(initialMovies);
      return;
    }

    setSearching(true);
    setAlert(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/movies/search?judul=${encodeURIComponent(query)}`);
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal mencari film');
      }
      setMovies(result.data || []);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Terjadi kesalahan saat mencari film.' });
      setMovies([]);
    } finally {
      setSearching(false);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = confirm('Yakin ingin menghapus film ini?');
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/movies/${id}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal menghapus film');
      }
      setMovies(movies.filter((movie) => movie.id_film !== id));
      setAlert({ type: 'success', message: 'Film berhasil dihapus.' });
    } catch (err) {
      setAlert({ type: 'danger', message: err.message || 'Gagal menghapus film.' });
    }
  }

  return (
    <>
      <header className="bg-dark text-white py-3">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <h1 className="h4 mb-0">Sinema Jayakarta</h1>
            <nav>
              <Link href="/" className="text-white me-3">Home</Link>
              <Link href="/add" className="text-white">Tambah Film</Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="container">
        <section className="hero-banner p-4 mb-4 text-center">
          <h1 className="display-6 fw-bold">Jelajahi Koleksi Film Indonesia</h1>
          <p className="lead">Temukan film terbaru dan klasik dengan mudah</p>
        </section>

        <div className="mb-3">
          <h2 className="h5 mb-3">Daftar Film</h2>
        </div>

        <form className="row g-2 mb-4" onSubmit={handleSearch}>
          <div className="col-sm-10">
            <input
              type="search"
              className="form-control bg-dark text-white border-secondary"
              placeholder="Cari judul film..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="col-sm-2 d-grid">
            <button className="btn btn-outline-primary" type="submit" disabled={searching}>
              {searching ? 'Mencari...' : 'Cari'}
            </button>
          </div>
        </form>

        {alert && (
          <div className={`alert alert-${alert.type} mb-4`} role="alert">
            {alert.message}
          </div>
        )}

        {movies.length === 0 ? (
          <div className="alert alert-secondary text-center">Tidak ada film yang dapat ditampilkan.</div>
        ) : (
          <div className="row g-3">
            {movies.map((movie, index) => (
              <div
                className="col-6 col-md-4 col-lg-3 position-relative"
                key={movie.id_film}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="card h-100 border-0 bg-transparent position-relative overflow-hidden">
                  <div className="position-relative" style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <img src={movie.cover} alt={movie.judul} className="card-img-top movie-cover w-100" />
                    <div className="position-absolute top-0 end-0 m-2">
                      <span className="badge bg-dark text-white">{movie.tahun_rilis}</span>
                    </div>
                  </div>
                  <div
                    className="card-body p-2"
                    style={{
                      background: 'rgba(0,0,0,0.7)',
                      borderRadius: '0 0 8px 8px'
                    }}
                  >
                    {hoveredIndex === index ? (
                      <div className="d-flex gap-1">
                        <Link href={`/movies/${movie.id_film}`} className="btn btn-sm btn-outline-primary flex-fill">Detail</Link>
                        <Link href={`/edit/${movie.id_film}`} className="btn btn-sm btn-outline-secondary">Edit</Link>
                        <button type="button" cl assName="btn btn-sm btn-outline-danger" onClick={() => handleDelete(movie.id_film)}>Hapus</button>
                      </div>
                    ) : (
                      <>
                        <h6 className="card-title text-white text-truncate mb-1">{movie.judul}</h6>
                        <p className="text-light small mb-2">{movie.bahasa}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/movies`, { cache: 'no-store' });
    const result = await response.json();
    if (!response.ok || !result.success) {
      return { props: { initialMovies: [], error: result.message || 'Gagal mengambil data film.' } };
    }
    return { props: { initialMovies: result.data } };
  } catch (err) {
    return { props: { initialMovies: [], error: err.message || 'Tidak dapat terhubung ke API.' } };
  }
}