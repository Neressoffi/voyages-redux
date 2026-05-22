import { useEffect, useState } from "react"
import { Button, Card, Col, Row, Badge, Alert, Spinner, Form } from "react-bootstrap"
import { Link, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchDestinationBySlug,
    clearSelectedDestination,
} from "../features/destinations/destinationsSlice"
import {
    fetchCommentsByDestination,
    storeComment,
    clearCommentMessages,
} from "../features/comments/commentsSlice"
import {
    fetchFavorites,
    storeFavorite,
    deleteFavorite,
} from "../features/favorites/favoritesSlice"
import { getRegionLabel } from "../utils/apiHelpers"

function DestinationDetailPage() {
    const { slug } = useParams()
    const dispatch = useDispatch()
    const { user, token } = useSelector((state) => state.auth)
    const { selectedDestination, status, error } = useSelector(
        (state) => state.destinations
    )
    const { destinationComments, error: commentError, successMessage } = useSelector(
        (state) => state.comments
    )
    const { favorites } = useSelector((state) => state.favorites)
    const [commentText, setCommentText] = useState("")

    useEffect(() => {
        if (slug) {
            dispatch(fetchDestinationBySlug(slug))
        }
        return () => {
            dispatch(clearSelectedDestination())
        }
    }, [dispatch, slug])

    useEffect(() => {
        if (selectedDestination?.id && user) {
            dispatch(fetchCommentsByDestination(selectedDestination.id))
            dispatch(fetchFavorites())
        }
    }, [dispatch, selectedDestination?.id, user])

    const isFavorite = favorites.some(
        (f) =>
            String(f.destination_id ?? f.destination?.id) ===
            String(selectedDestination?.id)
    )

    const handleFavorite = async () => {
        if (!user || !selectedDestination?.id) return
        if (isFavorite) {
            await dispatch(deleteFavorite(selectedDestination.id))
        } else {
            await dispatch(storeFavorite(selectedDestination.id))
        }
        dispatch(fetchFavorites())
    }

    const handleComment = async (e) => {
        e.preventDefault()
        if (!user || !selectedDestination?.id || !commentText.trim()) return
        try {
            await dispatch(
                storeComment({
                    destination_id: selectedDestination.id,
                    content: commentText,
                })
            ).unwrap()
            setCommentText("")
            dispatch(fetchCommentsByDestination(selectedDestination.id))
            dispatch(clearCommentMessages())
        } catch (err) {
            console.log(err)
        }
    }

    if (status === "pending") {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
            </div>
        )
    }

    if (error || !selectedDestination) {
        return (
            <Alert variant="warning">
                <h1>Destination introuvable</h1>
                {error && <p>{error}</p>}
                <Button as={Link} to="/destinations" variant="outline-primary" className="mt-3">
                    Retour
                </Button>
            </Alert>
        )
    }

    const destination = selectedDestination
    const regionLabel = getRegionLabel(destination)
    const image = destination.image || destination.image_url
    const lat = destination.lat ?? destination.latitude
    const lng = destination.lng ?? destination.longitude ?? destination.lon

    return (
        <section>
            <Card className="shadow-sm border-0 overflow-hidden mb-4">
                <Row className="g-0">
                    {image && (
                        <Col lg={6}>
                            <img className="detail-image w-100" src={image} alt={destination.name} />
                        </Col>
                    )}
                    <Col lg={image ? 6 : 12}>
                        <Card.Body className="p-4">
                            {regionLabel && <Badge bg="primary">{regionLabel}</Badge>}
                            <h1>{destination.name}</h1>
                            {destination.capital && (
                                <p className="text-muted">
                                    <span className="fw-bold">Capitale :</span> {destination.capital}
                                </p>
                            )}
                            {destination.description && (
                                <p className="text-muted">{destination.description}</p>
                            )}
                            {user && token && (
                                <Button
                                    variant={isFavorite ? "danger" : "outline-primary"}
                                    className="me-2"
                                    onClick={handleFavorite}
                                >
                                    {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                                </Button>
                            )}
                            <Button as={Link} to="/destinations" variant="outline-secondary">
                                Retour
                            </Button>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>

            {lat != null && lng != null && (
                <Card className="shadow-sm border-0 mb-4 p-3">
                    <h3 className="h5 mb-3">Carte</h3>
                    <iframe
                        title="carte"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        loading="lazy"
                        src={`https://www.google.com/maps?q=${lat},${lng}&z=10&output=embed`}
                    />
                </Card>
            )}

            <Card className="shadow-sm border-0 p-4 mb-4">
                <h3 className="h5 mb-3">Commentaires</h3>
                {commentError && <Alert variant="danger">{commentError}</Alert>}
                {successMessage && <Alert variant="success">{successMessage}</Alert>}
                {user ? (
                    <Form onSubmit={handleComment} className="mb-4">
                        <Form.Group>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Votre commentaire"
                                required
                            />
                        </Form.Group>
                        <Button type="submit" variant="outline-primary" className="mt-2">
                            Publier
                        </Button>
                    </Form>
                ) : (
                    <Alert variant="info">Connectez-vous pour commenter.</Alert>
                )}
                {destinationComments.length === 0 ? (
                    <p className="text-muted mb-0">Aucun commentaire.</p>
                ) : (
                    <ul className="list-unstyled mb-0">
                        {destinationComments.map((c) => (
                            <li key={c.id} className="border-bottom py-2">
                                <strong>{c.username ?? "Utilisateur"}</strong>
                                <p className="mb-0 text-muted">{c.content ?? c.message}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>
        </section>
    )
}

export default DestinationDetailPage
