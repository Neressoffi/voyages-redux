import { useEffect, useState } from "react"
import { Card, Table, Alert, Spinner, Badge, Button, Modal, Form } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchUsers,
    adminUpdateUserPassword,
    clearUserMessages,
} from "../features/users/usersSlice"

function DashboardUsersPage() {
    const dispatch = useDispatch()
    const { users, status, error, successMessage } = useSelector((state) => state.users)
    const [selectedUser, setSelectedUser] = useState(null)
    const [newPassword, setNewPassword] = useState("")

    useEffect(() => {
        dispatch(fetchUsers())
        dispatch(clearUserMessages())
    }, [dispatch])

    const handlePasswordSubmit = async (e) => {
        e.preventDefault()
        if (!selectedUser) return
        try {
            await dispatch(
                adminUpdateUserPassword({
                    user_id: selectedUser.id,
                    password: newPassword,
                })
            ).unwrap()
            setSelectedUser(null)
            setNewPassword("")
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <Card className="p-4 shadow-sm border-0">
            <h2 className="mb-3">Utilisateurs</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}
            {status === "pending" && (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            )}
            {users.length > 0 && (
                <Table responsive striped hover className="mb-0">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Login</th>
                            <th>Email</th>
                            <th>Prénom</th>
                            <th>Nom</th>
                            <th>Rôle</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id ?? u.username}>
                                <td>{u.id}</td>
                                <td>{u.username}</td>
                                <td>{u.email}</td>
                                <td>{u.firstName}</td>
                                <td>{u.lastName}</td>
                                <td>
                                    {u.role ? (
                                        <Badge bg={u.role === "admin" ? "primary" : "secondary"}>
                                            {u.role}
                                        </Badge>
                                    ) : (
                                        "—"
                                    )}
                                </td>
                                <td>
                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                        onClick={() => setSelectedUser(u)}
                                    >
                                        Mot de passe
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
            {status !== "pending" && users.length === 0 && (
                <p className="text-muted mb-0">Aucun utilisateur.</p>
            )}

            <Modal show={selectedUser != null} onHide={() => setSelectedUser(null)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>
                        Mot de passe — {selectedUser?.username}
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handlePasswordSubmit}>
                    <Modal.Body>
                        <Form.Group>
                            <Form.Label>Nouveau mot de passe</Form.Label>
                            <Form.Control
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                minLength={8}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setSelectedUser(null)}>
                            Annuler
                        </Button>
                        <Button type="submit" variant="primary">
                            Enregistrer
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Card>
    )
}

export default DashboardUsersPage
