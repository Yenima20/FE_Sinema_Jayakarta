import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export default function MovieDetail({ movie, error }) {
  if (error) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger">{error}</div>
        <Link href="/" className="btn btn-secondary">Kembali ke daftar</Link>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card shadow-sm">
            <img src={movie.cover} alt={movie.judul} className="card-img-top movie-cover" />
            <div className="card-body">
              <h3 className="card-title">{movie.judul}</h3>
              <p className="text-muted mb-2">{movie.tahun_rilis} · {movie.bahasa}</p>
              <p className="mb-1"><strong>Sutradara:</strong> {movie.sutradara}</p>
              <p className="mb-1"><strong>Rating:</strong> {movie.rating}</p>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card shadow-sm p-4">
            <h4>Sinopsis</h4>
            <p className="lead">{movie.sinopsis}</p>
            <hr />
            <div className="row">
              <div className="col-md-6 mb-3">
                <strong>ID Film</strong>
                <p>{movie.id_film}</p>
              </div>
              <div className="col-md-6 mb-3">
                <strong>Bahasa</strong>
                <p>{movie.bahasa}</p>
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Link href="/" className="btn btn-outline-secondary">Kembali</Link>
              <Link href={`/edit/${movie.id_film}`} className="btn btn-primary">Edit Film</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  try {
    const response = await fetch(`${API_BASE_URL}/api/movies/${id}`, { cache: 'no-store' });
    const result = await response.json();
    if (!response.ok || !result.success) {
      return { props: { movie: null, error: result.message || 'Film tidak ditemukan.' } };
    }
    return { props: { movie: result.data } };
  } catch (err) {
    return { props: { movie: null, error: 'Tidak dapat terhubung ke API.' } };
  }
}
