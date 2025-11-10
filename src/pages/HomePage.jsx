import { useSearchParams, Link } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import { AuthContext } from '../contexts/AuthContext';
import { ThemeContext } from '../contexts/ThemeContext';
import { getNotes, getArchivedNotes, deleteNote, archiveNote, unarchiveNote } from '../api/api';

export default function HomePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [notes, setNotes] = useState([]);
    const [archivedNotes, setArchivedNotes] = useState([]);
    const [loadingNotes, setLoadingNotes] = useState(true);
    const [loadingArchived, setLoadingArchived] = useState(true);
    const [loadingLogout, setLoadingLogout] = useState(false); // state logout loading
    const keyword = searchParams.get('keyword') || '';

    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    // Ambil data notes aktif dari API
    const fetchNotes = async () => {
        setLoadingNotes(true);
        try {
            const res = await getNotes(user.token);
            if (res.status === "success") setNotes(res.data);
        } catch (err) {
            console.error("Gagal fetch notes:", err);
        } finally {
            setLoadingNotes(false);
        }
    };

    // Ambil data notes arsip dari API
    const fetchArchivedNotes = async () => {
        setLoadingArchived(true);
        try {
            const res = await getArchivedNotes(user.token);
            if (res.status === "success") setArchivedNotes(res.data);
        } catch (err) {
            console.error("Gagal fetch archived notes:", err);
        } finally {
            setLoadingArchived(false);
        }
    };

    useEffect(() => {
        if (user?.token) {
            fetchNotes();
            fetchArchivedNotes();
        }
    }, [user]);

    // Hapus catatan
    const handleDelete = async (id) => {
        await deleteNote(id, user.token);
        fetchNotes();
        fetchArchivedNotes();
    };

    // Arsipkan / batal arsip catatan
    const handleArchive = async (id, isArchived) => {
        if (isArchived) await unarchiveNote(id, user.token);
        else await archiveNote(id, user.token);
        fetchNotes();
        fetchArchivedNotes();
    };

    // Logout dengan konfirmasi dan loading
    const handleLogout = async () => {
        const confirmed = window.confirm("Apakah Anda yakin ingin logout?");
        if (!confirmed) return;
        setLoadingLogout(true);
        await new Promise(resolve => setTimeout(resolve, 500)); // simulasi loading
        logout();
        setLoadingLogout(false);
    };

    // Filter notes aktif
    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    // Filter notes arsip
    const filteredArchived = archivedNotes.filter(note =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    if (loadingNotes || loadingArchived) return <p>Loading...</p>;

    return (
        <div className="container">
            <div className="header-top">
                <h1>Selamat Datang, {user?.name}!</h1>
                <div className="button-group">
                    <button onClick={toggleTheme} className="btn btn-theme">
                        {theme === "light" ? "🌙 Gelap" : "☀️ Terang"}
                    </button>
                    <Link to="/notes/new" className="btn btn-add">+ Tambah Catatan</Link>
                    <Link to="/archived" className="btn btn-archive">Lihat Arsip</Link>
                    <button onClick={handleLogout} className="btn btn-logout" disabled={loadingLogout}>
                        {loadingLogout ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </div>

            <SearchBar keyword={keyword} setKeyword={(newKeyword) => setSearchParams({ keyword: newKeyword })} />

            <div className="note-section-vertical">
                <div className="note-column">
                    <h2>Catatan Aktif</h2>
                    <NoteList
                        notes={filteredNotes}
                        onDelete={handleDelete}
                        onArchive={(id) => {
                            const note = notes.find(n => n.id === id);
                            handleArchive(id, note.archived);
                        }}
                    />
                </div>

                <div className="note-column">
                    <h2>Catatan Arsip</h2>
                    <NoteList
                        notes={filteredArchived}
                        onDelete={handleDelete}
                        onArchive={(id) => {
                            const note = archivedNotes.find(n => n.id === id);
                            handleArchive(id, note.archived);
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
