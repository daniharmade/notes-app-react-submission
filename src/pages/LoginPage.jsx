import { useState, useContext, useEffect, useRef } from "react";
import { login } from "../api/api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false); // state loading

    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const emailRef = useRef();

    // fokus otomatis ke input email saat mount
    useEffect(() => {
        emailRef.current.focus();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(""); // reset error
        setLoading(true); // mulai loading
        try {
            const res = await login({ email, password });
            if (res.status === "success") {
                const token = res.data.accessToken;
                const userRes = await fetch("https://notes-api.dicoding.dev/v1/users/me", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const userData = await userRes.json();
                if (userData.status === "success") {
                    loginUser(userData.data, token);
                    navigate("/"); // redirect ke HomePage
                }
            } else {
                setError(res.message);
            }
        } catch (err) {
            setError("Login gagal, coba lagi.");
        } finally {
            setLoading(false); // selesai loading
        }
    };

    return (
        <div className="auth-container">
            <h1>Login</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit} className="auth-form">
                <input
                    ref={emailRef}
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
                    {loading ? "Loading..." : "Login"}
                </button>
            </form>
            <p className="auth-footer">
                Belum memiliki akun? <Link to="/register">Daftar</Link>
            </p>
        </div>
    );
}
