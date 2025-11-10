import { useState, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import NewNotePage from './pages/NewNotePage';
import ArchivedPage from './pages/ArchivedPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Routes */}
              <Route path="/" element={<RequireAuth><HomePageWrapper /></RequireAuth>} />
              <Route path="/archived" element={<RequireAuth><ArchivedPageWrapper /></RequireAuth>} />
              <Route path="/notes/:id" element={<RequireAuth><DetailPageWrapper /></RequireAuth>} />
              <Route path="/notes/new" element={<RequireAuth><NewNotePageWrapper /></RequireAuth>} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
    </ThemeProvider>
  );
}

// Protected Route Component
function RequireAuth({ children }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  return children;
}

// Wrappers untuk notes
import { getAllNotes, addNote, deleteNote, archiveNote, unarchiveNote } from './utils/local-data';

function HomePageWrapper() {
  const [notes, setNotes] = useState(getAllNotes());

  const handleDelete = (id) => { deleteNote(id); setNotes(getAllNotes()); };
  const handleArchive = (id) => { archiveNote(id); setNotes(getAllNotes()); };
  const handleUnarchive = (id) => { unarchiveNote(id); setNotes(getAllNotes()); };

  return (
    <HomePage
      notes={notes}
      onDelete={handleDelete}
      onArchive={handleArchive}
      onUnarchive={handleUnarchive}
    />
  );
}

function ArchivedPageWrapper() {
  const [notes, setNotes] = useState(getAllNotes());

  const handleDelete = (id) => { deleteNote(id); setNotes(getAllNotes()); };
  const handleUnarchive = (id) => { unarchiveNote(id); setNotes(getAllNotes()); };

  return (
    <ArchivedPage
      notes={notes}
      onDelete={handleDelete}
      onArchive={handleUnarchive} // di archived, "archive" = unarchive
    />
  );
}

function DetailPageWrapper() {
  const [notes] = useState(getAllNotes());
  return <DetailPage notes={notes} />;
}

function NewNotePageWrapper() {
  const [notes, setNotes] = useState(getAllNotes());

  const handleAddNote = ({ title, body }) => {
    addNote({ title, body });
    setNotes(getAllNotes());
  };

  return <NewNotePage onAddNote={handleAddNote} />;
}
