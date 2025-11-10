import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function NoteForm({ onSuccess }) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { user } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (!title || !body) {
            setError("Judul dan isi catatan wajib diisi");
            setLoading(false);
            return;
        }

        try {
            await onSuccess({ title, body }); // panggil API createNote dari parent
            setTitle("");
            setBody("");
        } catch (err) {
            setError("Terjadi kesalahan saat menyimpan catatan");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <input
                type="text"
                placeholder="Judul Catatan"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                placeholder="Isi Catatan"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
            />
            <button type="submit" className="btn btn-save" disabled={loading}>
                {loading ? "Menyimpan..." : "Simpan"}
            </button>
        </form>
    );
}
