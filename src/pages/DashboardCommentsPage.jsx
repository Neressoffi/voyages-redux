import { useEffect, useState } from "react"
import { Card, Table, Alert, Spinner, Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchAllComments,
    deleteComment,
} from "../features/comments/commentsSlice"
import ConfirmModal from "../components/ConfirmModal"

function DashboardCommentsPage() {
    const dispatch = useDispatch()
    const { adminComments, status, error, successMessage } = useSelector(
        (state) => state.comments
    )
    const [deleteId, setDeleteId] = useState(null)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        dispatch(fetchAllComments())
    }, [dispatch])

    const handleConfirmDelete = async () => {
        if (!deleteId) return
        setDeleting(true)
        try {
            await dispatch(deleteComment(deleteId)).unwrap()
            setDeleteId(null)
            dispatch(fetchAllComments())
        } catch (err) {
            console.log(err)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <Card className="p-4 shadow-sm border-0">
            <h2 className="mb-3">Commentaires</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}
            {status === "pending" && (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            )}
            {adminComments.length > 0 && (
                <Table responsive striped hover>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Utilisateur</th>
                            <th>Destination</th>
                            <th>Commentaire</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {adminComments.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>{c.username ?? c.user_id}</td>
                                <td>{c.destination_name ?? c.destination_id}</td>
                                <td>{c.content ?? c.message}</td>
                                <td>
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={() => setDeleteId(c.id)}
                                    >
                                        Supprimer
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
            {status !== "pending" && adminComments.length === 0 && (
                <p className="text-muted mb-0">Aucun commentaire.</p>
            )}
            <ConfirmModal
                show={deleteId != null}
                title="Supprimer le commentaire"
                message="Confirmer la suppression de ce commentaire ?"
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteId(null)}
                loading={deleting}
            />
        </Card>
    )
}

export default DashboardCommentsPage
