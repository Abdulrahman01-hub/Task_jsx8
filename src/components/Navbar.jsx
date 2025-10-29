import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav style={{ padding: 20, background: "#eee" }}>
            <Link to="/">Home</Link> |{" "}
            <Link to="/admin">Admin</Link> |{" "}
            <Link to="/posts">Posts</Link>
        </nav>
    );
}   