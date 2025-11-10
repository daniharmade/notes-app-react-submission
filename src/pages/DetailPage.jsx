import { useParams } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getNoteDetail } from '../api/api';

export default function DetailPage() {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch detail note dari API
    const fetchNoteDetail = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getNoteDetail(id, user.token);
            if (res.status === "success") {
                setNote(res.data);
            } else {
                setError(res.message || "Catatan tidak ditemukan");
            }
        } catch (err) {
            setError("Gagal memuat catatan, coba lagi.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.token) {
            fetchNoteDetail();
        }
    }, [id, user]);

    if (loading) return <p>Loading...</p>;

    if (error || !note) {
        return (
            <div className="container not-found">
                <h2>Catatan tidak ditemukan 😢</h2>
                <p>{error || "Periksa kembali tautan atau pilih catatan lain."}</p>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="note-detail">
                <h2 className="note-detail-title">{note.title}</h2>
                <p className="note-detail-date">
                    {new Date(note.createdAt).toLocaleString()}
                </p>
                <div className="note-detail-body">
                    <p>{note.body}</p>
                </div>
            </div>
        </div>
    );
}
