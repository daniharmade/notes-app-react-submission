import { Link } from 'react-router-dom';

export default function NoteItem({ id, title, body, createdAt, archived, onDelete, onArchive }) {
    return (
        <div className="note-item">
            <h3 className="note-title">{title}</h3>
            <small className="note-date">{new Date(createdAt).toLocaleString()}</small>
            <p className="note-body">
                {body.length > 250 ? body.substring(0, 250) + '...' : body}
            </p>

            <div className="note-actions">
                <Link to={`/notes/${id}`} className="btn btn-detail">
                    Selengkapnya
                </Link>
                <button className="btn btn-archive" onClick={() => onArchive(id)}>
                    {archived ? 'Batal Arsip' : 'Arsipkan'}
                </button>
                <button className="btn btn-delete" onClick={() => onDelete(id)}>
                    Hapus
                </button>
            </div>
        </div>
    );
}
