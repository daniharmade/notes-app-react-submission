import { useState, useEffect, useRef } from "react";
import { register } from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false); // state loading

    const navigate = useNavigate();
    const nameRef = useRef();

    // fokus otomatis ke input nama saat mount
    useEffect(() => {
        nameRef.current.focus();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true); // mulai loading
        try {
            const res = await register({ name, email, password });
            if (res.status === "success") {
                setSuccess("Registrasi berhasil! Silahkan login.");
                setTimeout(() => navigate("/login"), 1000);
            } else {
                setError(res.message);
            }
        } catch (err) {
            setError("Registrasi gagal, coba lagi.");
        } finally {
            setLoading(false); // selesai loading
        }
    };

    return (
        <div className="auth-container">
            <h1>Register</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <form onSubmit={handleSubmit} className="auth-form">
                <input
                    ref={nameRef}
                    type="text"
                    placeholder="Nama"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Register"}
                </button>
            </form>
            <p className="auth-footer">
                Sudah memiliki akun? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}
