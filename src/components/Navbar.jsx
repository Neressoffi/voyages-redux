import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap"
import { NavLink, useNavigate } from "react-router-dom"
import { logout } from "../features/auth/authSlice"
import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../features/theme/themeSlice"

function Navbar() {
    const { user } = useSelector((state) => state.auth)
    const { mode } = useSelector((state) => state.theme)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogout = () => {
        dispatch(logout())
        navigate("/login")
    }

    return (
        <BootstrapNavbar
            bg="primary"
            data-bs-theme={mode}
            expand="lg"
            className="shadow-sm"
        >
            <Container>
                <BootstrapNavbar.Brand as={NavLink} to="/">
                    Voyages
                </BootstrapNavbar.Brand>
                <BootstrapNavbar.Toggle aria-controls="main-navbar" />
                <BootstrapNavbar.Collapse id="main-navbar">
                    <Nav className="ms-auto align-items-lg-center">
                        <Nav.Link as={NavLink} to="/">
                            Accueil
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/destinations">
                            Destinations
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/search">
                            Rechercher
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/contact">
                            Contact
                        </Nav.Link>
                        <Button
                            variant="outline-light"
                            size="sm"
                            className="me-2"
                            onClick={() => dispatch(toggleTheme())}
                        >
                            {mode === "dark" ? "Clair" : "Sombre"}
                        </Button>
                        {user ? (
                            <>
                                <Nav.Link as={NavLink} to="/profile" className="me-2">
                                    Profil
                                </Nav.Link>
                                {user.role === "admin" && (
                                    <Nav.Link as={NavLink} to="/dashboard" className="me-2">
                                        Dashboard
                                    </Nav.Link>
                                )}
                                <Button variant="outline-light" onClick={handleLogout}>
                                    Déconnexion
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={NavLink} to="/register">
                                    Inscription
                                </Nav.Link>
                                <Nav.Link as={NavLink} to="/login">
                                    Connexion
                                </Nav.Link>
                            </>
                        )}
                        <Nav.Link as={NavLink} to="/about">
                            A propos
                        </Nav.Link>
                    </Nav>
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
    )
}

export default Navbar
