import { useEffect, useState } from "react"
import { Card, Col, Row, Alert, Spinner, Form } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchDestinations,
    fetchDestinationsByRegion,
    fetchRegions,
} from "../features/destinations/destinationsSlice"
import DestinationCard from "../components/DestinationCard"

function DestinationsPage() {
    const dispatch = useDispatch()
    const { destinations, regions, status, error } = useSelector(
        (state) => state.destinations
    )
    const [selectedRegion, setSelectedRegion] = useState("")

    useEffect(() => {
        dispatch(fetchRegions())
        dispatch(fetchDestinations())
    }, [dispatch])

    const handleRegionChange = (e) => {
        const value = e.target.value
        setSelectedRegion(value)
        if (value === "") {
            dispatch(fetchDestinations())
        } else {
            dispatch(fetchDestinationsByRegion(value))
        }
    }

    return (
        <section>
            <div className="text-center mb-4">
                <h1 className="mb-3 pb-3 border-bottom">Destinations</h1>
                <p className="text-muted mb-0">Choisissez une destination</p>
            </div>

            {regions.length > 0 && (
                <Card className="mb-4 shadow-sm border-0">
                    <Card.Body>
                        <Form.Group>
                            <Form.Label>Filtrer par région</Form.Label>
                            <Form.Select
                                value={selectedRegion}
                                onChange={handleRegionChange}
                            >
                                <option value="">Toutes les régions</option>
                                {regions.map((region) => (
                                    <option
                                        key={region.id}
                                        value={region.slug || region.id}
                                    >
                                        {region.name}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Card.Body>
                </Card>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            {status === "pending" && (
                <div className="text-center py-5">
                    <Spinner animation="border" />
                </div>
            )}

            {status !== "pending" && destinations.length === 0 && (
                <Alert variant="info">Aucune destination disponible.</Alert>
            )}

            {status !== "pending" && destinations.length > 0 && (
                <Row className="g-4">
                    {destinations.map((destination) => (
                        <Col md={6} lg={4} key={destination.id || destination.slug}>
                            <DestinationCard destination={destination} />
                        </Col>
                    ))}
                </Row>
            )}
        </section>
    )
}

export default DestinationsPage
