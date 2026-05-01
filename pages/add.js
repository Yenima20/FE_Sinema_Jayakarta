import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

const initialForm = {
  judul: '',
  tahun_rilis: '',
  sutradara: '',
  sinopsis: '',
  rating: '',
  bahasa: '',
  cover: ''
};

export default function AddMovie() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal menambahkan film.');
      }
      router.push('/');
    } catch (err) {
      setMessage({ type: 'danger', text: err.message || 'Terjadi kesalahan saat menyimpan data.' });
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <main className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h1 className="h3">Tambah Film Baru</h1>
          <p className="text-muted">Isi detail film untuk ditambahkan ke koleksi.</p>
        </div>
        <Link href="/" className="btn btn-outline-secondary">Kembali</Link>
      </div>

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Judul Film</label>
            <input name="judul" value={form.judul} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Tahun Rilis</label>
            <input name="tahun_rilis" value={form.tahun_rilis} onChange={handleChange} type="number" className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Sutradara</label>
            <input name="sutradara" value={form.sutradara} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Bahasa</label>
            <input name="bahasa" value={form.bahasa} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Cover URL</label>
            <input name="cover" value={form.cover} onChange={handleChange} className="form-control" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Sinopsis</label>
            <textarea name="sinopsis" value={form.sinopsis} onChange={handleChange} className="form-control" rows="5" required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Rating</label>
            <input name="rating" value={form.rating} onChange={handleChange} className="form-control" placeholder="Contoh: 5.0" required />
          </div>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan Film'}</button>
            <Link href="/" className="btn btn-outline-secondary">Batal</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
