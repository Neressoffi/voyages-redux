import { useEffect } from "react"
import { Button, Card, Alert, Form, Spinner } from "react-bootstrap"
import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useDispatch, useSelector } from "react-redux"
import {
    fetchRegions,
    storeDestination,
    clearDestinationMessages,
} from "../features/destinations/destinationsSlice"

const destinationSchema = yup.object({
    name: yup.string().required("Le nom est obligatoire"),
    slug: yup
        .string()
        .required("Le slug est obligatoire")
        .matches(/^[a-z0-9-]+$/, "Slug en minuscules, chiffres et tirets"),
    capital: yup.string().required("La capitale est obligatoire"),
    description: yup.string().required().min(10),
    image: yup.string().required().url(),
    region: yup.string().required("La région est obligatoire"),
})

function DashboardDestinationsCreatePage() {
    const dispatch = useDispatch()
    const { regions, status, error, successMessage } = useSelector(
        (state) => state.destinations
    )

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(destinationSchema),
        defaultValues: {
            name: "",
            slug: "",
            capital: "",
            description: "",
            image: "",
            region: "",
        },
    })

    useEffect(() => {
        dispatch(fetchRegions())
        dispatch(clearDestinationMessages())
    }, [dispatch])

    const onSubmit = async (data) => {
        try {
            await dispatch(
                storeDestination({
                    name: data.name,
                    slug: data.slug,
                    capital: data.capital,
                    description: data.description,
                    image: data.image,
                    region: Number(data.region),
                })
            ).unwrap()
            reset()
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <Card className="p-4 shadow-sm border-0">
            <h2 className="mb-3">Ajouter une destination</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}
            {regions.length === 0 && status === "pending" && (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            )}
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3">
                    <Form.Label>Nom</Form.Label>
                    <Form.Control {...register("name")} isInvalid={!!errors.name} />
                    <Form.Control.Feedback type="invalid">
                        {errors.name?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Slug (unique)</Form.Label>
                    <Form.Control {...register("slug")} isInvalid={!!errors.slug} />
                    <Form.Control.Feedback type="invalid">
                        {errors.slug?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Capitale</Form.Label>
                    <Form.Control {...register("capital")} isInvalid={!!errors.capital} />
                    <Form.Control.Feedback type="invalid">
                        {errors.capital?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Région (id)</Form.Label>
                    <Form.Select {...register("region")} isInvalid={!!errors.region}>
                        <option value="">Choisir</option>
                        {regions.map((r) => (
                            <option key={r.id} value={r.id}>
                                {r.name}
                            </option>
                        ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                        {errors.region?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Image URL</Form.Label>
                    <Form.Control {...register("image")} isInvalid={!!errors.image} />
                    <Form.Control.Feedback type="invalid">
                        {errors.image?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={4}
                        {...register("description")}
                        isInvalid={!!errors.description}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.description?.message}
                    </Form.Control.Feedback>
                </Form.Group>
                <Button type="submit" variant="outline-primary" disabled={status === "pending"}>
                    {status === "pending" ? "Création..." : "Créer"}
                </Button>
            </Form>
        </Card>
    )
}

export default DashboardDestinationsCreatePage
