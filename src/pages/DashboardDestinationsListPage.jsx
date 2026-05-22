import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Card, Table, Alert, Spinner, Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchDestinations,
    deleteDestination,
} from "../features/destinations/destinationsSlice"
import { canDeleteDestination } from "../utils/destinationHelpers"
import { getRegionLabel } from "../utils/apiHelpers"
import ConfirmModal from "../components/ConfirmModal"

function DashboardDestinationsListPage() {
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.auth)
    const { destinations, status, error, successMessage } = useSelector(
        (state) => state.destinations
    )
    const [deleteId, setDeleteId] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [denyMessage, setDenyMessage] = useState(null)

    useEffect(() => {
        dispatch(fetchDestinations())
    }, [dispatch])

    const handleDeleteClick = (destination) => {
        if (canDeleteDestination(destination, user)) {
            setDenyMessage(null)
            setDeleteId(destination.id)
        } else {
            setDeleteId(null)
            setDenyMessage(
                "Vous ne pouvez pas supprimer cet élément. Seul le créateur peut supprimer cette destination."
            )
        }
    }

    const handleConfirmDelete = async () => {
        if (!deleteId) return
        setDeleting(true)
        try {
            await dispatch(deleteDestination(deleteId)).unwrap()
            setDeleteId(null)
        } catch (err) {
            console.log(err)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <Card className="p-4 shadow-sm border-0">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="mb-0">Liste des destinations</h2>
                <Button as={Link} to="/dashboard/destinations/create" variant="outline-primary">
                    Ajouter
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}
            {denyMessage && (
                <Alert variant="warning" dismissible onClose={() => setDenyMessage(null)}>
                    {denyMessage}
                </Alert>
            )}

            {status === "pending" && (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            )}

            {status !== "pending" && destinations.length === 0 && (
                <p className="text-muted mb-0">Aucune destination.</p>
            )}

            {destinations.length > 0 && (
                <Table responsive striped hover className="mb-0">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Slug</th>
                            <th>Capitale</th>
                            <th>Région</th>
                            <th>Créateur</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {destinations.map((d) => (
                            <tr key={d.id ?? d.slug}>
                                <td>{d.name}</td>
                                <td>{d.slug}</td>
                                <td>{d.capital}</td>
                                <td>{getRegionLabel(d)}</td>
                                <td>{d.user_id ?? d.created_by ?? "—"}</td>
                                <td>
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={() => handleDeleteClick(d)}
                                    >
                                        Supprimer
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            <ConfirmModal
                show={deleteId != null}
                title="Supprimer la destination"
                message="Confirmer la suppression de cette destination ?"
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeleteId(null)}
                loading={deleting}
            />
        </Card>
    )
}

export default DashboardDestinationsListPage
