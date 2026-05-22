import { Button, Card, Badge } from "react-bootstrap"
import { Link } from "react-router-dom"
import { getRegionLabel } from "../utils/apiHelpers"

function DestinationCard({ destination }) {
    const regionLabel = getRegionLabel(destination)
    const image = destination.image || destination.image_url

    return (
        <Card className="h-100 shadow-sm border-0 destination-card">
            {image && (
                <Card.Img variant="top" src={image} alt={destination.name} />
            )}
            <Card.Body className="d-flex flex-column">
                {regionLabel && (
                    <div className="mb-2">
                        <Badge bg="primary">{regionLabel}</Badge>
                    </div>
                )}
                <Card.Title>{destination.name}</Card.Title>
                {destination.capital && (
                    <Card.Text className="text-muted">
                        <span className="fw-bold">Capitale :</span>{" "}
                        {destination.capital}
                    </Card.Text>
                )}
                <Button
                    as={Link}
                    to={`/destinations/${destination.slug}`}
                    variant="outline-primary"
                    className="mt-3"
                >
                    Voir le détail
                </Button>
            </Card.Body>
        </Card>
    )
}

export default DestinationCard
