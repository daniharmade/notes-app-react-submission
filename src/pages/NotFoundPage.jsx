import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="container not-found">
            <h2>404 - Halaman Tidak Ditemukan 😢</h2>
            <p>Ups, sepertinya halaman yang kamu cari tidak tersedia.</p>
            <Link to="/" className="btn">Kembali ke Beranda</Link>
        </div>
    );
}
