import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {

    const navigate = useNavigate();

    const isLoggedIn = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">

            <div className="navbar-container">

                <Link to="/" className="logo">
                    HirePath
                </Link>

                <div className="nav-links">

                    <Link to="/">Home</Link>

                    {isLoggedIn && (
                        <>
                            <Link to="/jobs">Jobs</Link>
                            <Link to="/savedJobs">Saved Jobs</Link>
                            <Link to="/applications">Applications</Link>
                        </>
                    )}

                    <Link to="/about">About</Link>

                    <Link to="/contact">Contact</Link>

                </div>

                <div className="nav-buttons">

                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" className="login-btn">
                                Login
                            </Link>

                            <Link to="/register" className="register-btn">
                                Register
                            </Link>
                        </>
                    ) : (
                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}

                </div>

            </div>

        </nav>
    );
};

export default Navbar;