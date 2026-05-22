import { useEffect, useState } from "react"
import {
    Card,
    Col,
    Row,
    Badge,
    Nav,
    Alert,
    Button,
    Modal,
    Form,
    Spinner,
} from "react-bootstrap"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { setUser } from "../features/auth/authSlice"
import { getDiceBearAvatar } from "../utils/dicebear"
import { fetchFavorites } from "../features/favorites/favoritesSlice"
import { fetchCommentsByUser } from "../features/comments/commentsSlice"
import {
    updateUserProfile,
    updateUserPassword,
    clearUserMessages,
} from "../features/users/usersSlice"
import DestinationCard from "../components/DestinationCard"

function ProfilePage() {
    const dispatch = useDispatch()
    const user = useSelector((state) => state.auth.user)
    const { favorites, status: favStatus } = useSelector((state) => state.favorites)
    const { userComments } = useSelector((state) => state.comments)
    const { error, successMessage } = useSelector((state) => state.users)
    const [tab, setTab] = useState("infos")
    const [showEdit, setShowEdit] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [profileForm, setProfileForm] = useState({})
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
    })

    useEffect(() => {
        if (user?.id) {
            dispatch(fetchFavorites())
            dispatch(fetchCommentsByUser(user.id))
            dispatch(clearUserMessages())
        }
    }, [dispatch, user?.id])

    useEffect(() => {
        if (user) {
            setProfileForm({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                email: user.email || "",
                gender: user.gender || "",
            })
        }
    }, [user])

    if (!user) return null

    const avatarUrl = user.avatar || getDiceBearAvatar(user.username)

    const handleProfileSave = async (e) => {
        e.preventDefault()
        try {
            const result = await dispatch(
                updateUserProfile({
                    id: user.id,
                    firstName: profileForm.firstName,
                    lastName: profileForm.lastName,
                    email: profileForm.email,
                    gender: profileForm.gender,
                })
            ).unwrap()
            const updated = result?.user || { ...user, ...profileForm }
            dispatch(setUser(updated))
            setShowEdit(false)
        } catch (err) {
            console.log(err)
        }
    }

    const handlePasswordSave = async (e) => {
        e.preventDefault()
        try {
            await dispatch(
                updateUserPassword({
                    currentPassword: passwordForm.currentPassword,
                    newPassword: passwordForm.newPassword,
                })
            ).unwrap()
            setShowPassword(false)
            setPasswordForm({ currentPassword: "", newPassword: "" })
        } catch (err) {
            console.log(err)
        }
    }

    const favoriteDestinations = favorites
        .map((f) => f.destination || f)
        .filter((d) => d && d.name)

    return (
        <section>
            <Card className="p-4 shadow-sm border-0 mb-4">
                <Row className="align-items-center">
                    <Col md={2} className="text-center mb-3 mb-md-0">
                        <img
                            src={avatarUrl}
                            alt="Avatar"
                            className="rounded-circle img-fluid"
                            style={{ maxWidth: "120px" }}
                        />
                    </Col>
                    <Col md={10}>
                        <h1 className="mb-2">
                            Bonjour {user.firstName} {user.lastName}
                        </h1>
                        {user.role && <Badge bg="primary">{user.role}</Badge>}
                        <p className="text-muted mt-2 mb-0">
                            <span className="fw-bold">Login :</span> {user.username}
                        </p>
                        <p className="text-muted mb-0">
                            <span className="fw-bold">Email :</span> {user.email}
                        </p>
                        <Button
                            variant="outline-primary"
                            size="sm"
                            className="me-2 mt-2"
                            onClick={() => setShowEdit(true)}
                        >
                            Modifier le profil
                        </Button>
                        <Button
                            variant="outline-secondary"
                            size="sm"
                            className="mt-2"
                            onClick={() => setShowPassword(true)}
                        >
                            Modifier le mot de passe
                        </Button>
                    </Col>
                </Row>
            </Card>

            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}

            <Nav variant="tabs" className="mb-3">
                <Nav.Item>
                    <Nav.Link active={tab === "infos"} onClick={() => setTab("infos")}>
                        Informations
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link active={tab === "favorites"} onClick={() => setTab("favorites")}>
                        Favoris
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link active={tab === "comments"} onClick={() => setTab("comments")}>
                        Mes commentaires
                    </Nav.Link>
                </Nav.Item>
            </Nav>

            {tab === "infos" && (
                <Card className="p-4 shadow-sm border-0">
                    {user.gender && (
                        <p className="text-muted mb-0">
                            <span className="fw-bold">Genre :</span> {user.gender}
                        </p>
                    )}
                </Card>
            )}

            {tab === "favorites" && (
                <Card className="p-4 shadow-sm border-0">
                    {favStatus === "pending" && <Spinner animation="border" />}
                    {favoriteDestinations.length === 0 ? (
                        <p className="text-muted mb-0">Aucun favori.</p>
                    ) : (
                        <Row className="g-4">
                            {favoriteDestinations.map((d) => (
                                <Col md={6} lg={4} key={d.id || d.slug}>
                                    <DestinationCard destination={d} />
                                </Col>
                            ))}
                        </Row>
                    )}
                </Card>
            )}

            {tab === "comments" && (
                <Card className="p-4 shadow-sm border-0">
                    {userComments.length === 0 ? (
                        <p className="text-muted mb-0">Aucun commentaire.</p>
                    ) : (
                        <ul className="list-unstyled mb-0">
                            {userComments.map((c) => (
                                <li key={c.id} className="border-bottom py-2">
                                    <p className="mb-1">{c.content ?? c.message}</p>
                                    {c.destination_slug && (
                                        <Link to={`/destinations/${c.destination_slug}`}>
                                            Voir la destination
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            )}

            <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Modifier le profil</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleProfileSave}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Prénom</Form.Label>
                            <Form.Control
                                value={profileForm.firstName}
                                onChange={(e) =>
                                    setProfileForm({ ...profileForm, firstName: e.target.value })
                                }
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Nom</Form.Label>
                            <Form.Control
                                value={profileForm.lastName}
                                onChange={(e) =>
                                    setProfileForm({ ...profileForm, lastName: e.target.value })
                                }
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={profileForm.email}
                                onChange={(e) =>
                                    setProfileForm({ ...profileForm, email: e.target.value })
                                }
                            />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Genre</Form.Label>
                            <Form.Select
                                value={profileForm.gender}
                                onChange={(e) =>
                                    setProfileForm({ ...profileForm, gender: e.target.value })
                                }
                            >
                                <option value="">—</option>
                                <option value="homme">Homme</option>
                                <option value="femme">Femme</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEdit(false)}>
                            Annuler
                        </Button>
                        <Button type="submit" variant="primary">
                            Enregistrer
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            <Modal show={showPassword} onHide={() => setShowPassword(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Modifier le mot de passe</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handlePasswordSave}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Mot de passe actuel</Form.Label>
                            <Form.Control
                                type="password"
                                value={passwordForm.currentPassword}
                                onChange={(e) =>
                                    setPasswordForm({
                                        ...passwordForm,
                                        currentPassword: e.target.value,
                                    })
                                }
                                required
                            />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Nouveau mot de passe</Form.Label>
                            <Form.Control
                                type="password"
                                value={passwordForm.newPassword}
                                onChange={(e) =>
                                    setPasswordForm({
                                        ...passwordForm,
                                        newPassword: e.target.value,
                                    })
                                }
                                required
                                minLength={8}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowPassword(false)}>
                            Annuler
                        </Button>
                        <Button type="submit" variant="primary">
                            Enregistrer
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </section>
    )
}

export default ProfilePage
