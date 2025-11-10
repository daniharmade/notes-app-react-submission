import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { createNote } from '../api/api';

export default function NewNotePage() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleAddNote = async (noteData) => {
        try {
            const res = await createNote(noteData, user.token);
            if (res.status === "success") {
                alert("Catatan berhasil dibuat!");
                navigate('/'); // kembali ke HomePage setelah submit
            } else {
                alert(res.message || "Gagal membuat catatan");
            }
        } catch (err) {
            console.error("Gagal membuat catatan:", err);
            alert("Terjadi kesalahan, coba lagi.");
        }
    };

    return (
        <div className="container">
            <h2>Tambah Catatan Baru</h2>
            <NoteForm onSuccess={handleAddNote} />
        </div>
    );
}
