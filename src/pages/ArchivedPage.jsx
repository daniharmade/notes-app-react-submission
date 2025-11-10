import { useContext, useEffect, useState } from 'react';
import NoteList from '../components/NoteList';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../api/api';

export default function ArchivedPage() {
    const { user } = useContext(AuthContext);
    const [archivedNotes, setArchivedNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Ambil data catatan arsip dari API
    const fetchArchivedNotes = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getArchivedNotes(user.token);
            if (res.status === "success") {
                setArchivedNotes(res.data);
            } else {
                setError(res.message || "Gagal mengambil catatan arsip");
            }
        } catch (err) {
            console.error(err);
            setError("Terjadi kesalahan saat mengambil catatan arsip");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.token) fetchArchivedNotes();
    }, [user]);

    // Hapus catatan
    const handleDelete = async (id) => {
        await deleteNote(id, user.token);
        fetchArchivedNotes();
    };

    // Batal arsip
    const handleUnarchive = async (id) => {
        await unarchiveNote(id, user.token);
        fetchArchivedNotes();
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div className="container">
            <div className="header-top">
                <h1>Catatan Arsip</h1>
                <Link to="/" className="btn btn-back">← Kembali ke Catatan Aktif</Link>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <NoteList
                notes={archivedNotes}
                onDelete={handleDelete}
                onArchive={handleUnarchive} // tombol "Batal Arsip"
            />
        </div>
    );
}
