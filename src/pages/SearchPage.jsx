import { useEffect } from "react"
import { Button, Card, Col, Row, Alert, Form, Spinner } from "react-bootstrap"
import { useForm } from "react-hook-form"
import { useNavigate, useSearchParams } from "react-router-dom"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useDispatch, useSelector } from "react-redux"
import { runSearch } from "../features/search/searchSlice"
import { fetchRegions } from "../features/destinations/destinationsSlice"
import DestinationCard from "../components/DestinationCard"

const searchSchema = yup.object({
    keyword: yup.string().min(0),
    region: yup.string(),
})

function SearchPage() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [searchParams] = useSearchParams()
    const keywordParam = searchParams.get("q") || ""
    const regionParam = searchParams.get("region") || ""
    const { results, status, error } = useSelector((state) => state.search)
    const { regions } = useSelector((state) => state.destinations)

    const { register, handleSubmit, setValue } = useForm({
        defaultValues: { keyword: keywordParam, region: regionParam },
        resolver: yupResolver(searchSchema),
    })

    useEffect(() => {
        dispatch(fetchRegions())
    }, [dispatch])

    useEffect(() => {
        setValue("keyword", keywordParam)
        setValue("region", regionParam)
        if (keywordParam || regionParam) {
            dispatch(runSearch({ keyword: keywordParam, region: regionParam }))
        }
    }, [dispatch, keywordParam, regionParam, setValue])

    const onSubmit = (data) => {
        const params = new URLSearchParams()
        if (data.keyword) params.set("q", data.keyword)
        if (data.region) params.set("region", data.region)
        navigate(`/search?${params.toString()}`)
    }

    return (
        <section>
            <h1 className="mb-4">Rechercher une destination</h1>
            <Card className="shadow-sm border-0 mb-4">
                <Card.Body>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Form.Group className="mb-3">
                            <Form.Label>Mot-clé (nom, capitale, slug)</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="France, Paris, europe..."
                                {...register("keyword")}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Région</Form.Label>
                            <Form.Select {...register("region")}>
                                <option value="">Toutes les régions</option>
                                {regions.map((r) => (
                                    <option key={r.id} value={r.slug || r.id}>
                                        {r.name}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        <Button type="submit" variant="outline-primary">
                            Rechercher
                        </Button>
                    </Form>
                </Card.Body>
            </Card>

            {error && <Alert variant="danger">{error}</Alert>}

            {(keywordParam || regionParam) && (
                <>
                    <h2 className="h4 mb-3">Résultats</h2>
                    {status === "pending" && (
                        <div className="text-center py-4">
                            <Spinner animation="border" />
                        </div>
                    )}
                    {status !== "pending" && results.length > 0 && (
                        <Row className="g-4">
                            {results.map((d) => (
                                <Col md={6} lg={4} key={d.id || d.slug}>
                                    <DestinationCard destination={d} />
                                </Col>
                            ))}
                        </Row>
                    )}
                    {status !== "pending" && results.length === 0 && (
                        <Alert variant="warning">Aucun résultat.</Alert>
                    )}
                </>
            )}
        </section>
    )
}

export default SearchPage
