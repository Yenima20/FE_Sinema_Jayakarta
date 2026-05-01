import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export default function EditMovie({ movie, error }) {
  const [form, setForm] = useState(movie || {});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  if (error) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger">{error}</div>
        <Link href="/" className="btn btn-secondary">Kembali ke daftar</Link>
      </main>
    );
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/movies/${movie.id_film}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal memperbarui film.');
      }
      router.push(`/movies/${movie.id_film}`);
    } catch (err) {
      setMessage({ type: 'danger', text: err.message || 'Terjadi kesalahan saat menyimpan.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h1 className="h3">Edit Film</h1>
          <p className="text-muted">Perbarui detail film di sini.</p>
        </div>
        <Link href="/" className="btn btn-outline-secondary">Kembali</Link>
      </div>

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Judul Film</label>
            <input name="judul" value={form.judul || ''} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Tahun Rilis</label>
            <input name="tahun_rilis" value={form.tahun_rilis || ''} onChange={handleChange} type="number" className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Sutradara</label>
            <input name="sutradara" value={form.sutradara || ''} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Bahasa</label>
            <input name="bahasa" value={form.bahasa || ''} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Cover URL</label>
            <input name="cover" value={form.cover || ''} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Sinopsis</label>
            <textarea name="sinopsis" value={form.sinopsis || ''} onChange={handleChange} className="form-control" rows="5" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Rating</label>
            <input name="rating" value={form.rating || ''} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Perbarui Film'}</button>
            <Link href={`/movies/${movie.id_film}`} className="btn btn-outline-secondary">Batal</Link>
          </div>
        </form>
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
