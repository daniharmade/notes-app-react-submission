const BASE_URL = "https://notes-api.dicoding.dev/v1";

// Helper fetch dengan header Authorization
async function request(url, method = "GET", body = null, token = null) {
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${BASE_URL}${url}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
    });

    return res.json();
}

// ===========================
// Auth
// ===========================
export async function register({ name, email, password }) {
    return request("/register", "POST", { name, email, password });
}

export async function login({ email, password }) {
    return request("/login", "POST", { email, password });
}

export async function getUser(token) {
    return request("/users/me", "GET", null, token);
}

// ===========================
// Notes
// ===========================
export async function getNotes(token) {
    return request("/notes", "GET", null, token);
}

export async function getArchivedNotes(token) {
    return request("/notes/archived", "GET", null, token);
}

export async function getNoteDetail(id, token) {
    return request(`/notes/${id}`, "GET", null, token);
}

export async function createNote({ title, body }, token) {
    return request("/notes", "POST", { title, body }, token);
}

export async function deleteNote(id, token) {
    return request(`/notes/${id}`, "DELETE", null, token);
}

export async function archiveNote(id, token) {
    return request(`/notes/${id}/archive`, "POST", null, token);
}

export async function unarchiveNote(id, token) {
    return request(`/notes/${id}/unarchive`, "POST", null, token);
}
