import { useEffect } from "react"
import { Button, Card, Alert, Form } from "react-bootstrap"
import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useDispatch, useSelector } from "react-redux"
import { storeContact, clearContactMessages } from "../features/contact/contactSlice"

const contactSchema = yup.object({
    name: yup.string().required("Le nom est obligatoire"),
    email: yup
        .string()
        .required("L'email est obligatoire")
        .email("L'email est invalide"),
    subject: yup
        .string()
        .required("Le sujet est obligatoire")
        .min(5, "Le sujet doit avoir au moins 5 caractères"),
    message: yup
        .string()
        .required("Le message est obligatoire")
        .min(10, "Le message doit avoir au moins 10 caractères"),
})

function getUserDisplayName(user) {
    if (!user) return ""
    if (user.firstName || user.lastName) {
        return `${user.firstName || ""} ${user.lastName || ""}`.trim()
    }
    return user.name || user.username || ""
}

function ContactPage() {
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.auth)
    const { error, successMessage, status } = useSelector((state) => state.contact)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    })

    useEffect(() => {
        dispatch(clearContactMessages())
    }, [dispatch])

    useEffect(() => {
        if (user) {
            reset({
                name: getUserDisplayName(user),
                email: user.email || "",
                subject: "",
                message: "",
            })
        }
    }, [user, reset])

    const onSubmit = async (data) => {
        const payload = { ...data }

        if (user?.id) {
            payload.user_id = user.id
        }

        try {
            await dispatch(storeContact(payload)).unwrap()
            if (user) {
                reset({
                    name: getUserDisplayName(user),
                    email: user.email || "",
                    subject: "",
                    message: "",
                })
            } else {
                reset()
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <Card className="mx-auto w-75 shadow-sm border-0">
            <Card.Body>
                <h1 className="mb-3 pb-3 border-bottom">Contact</h1>

                {error && <Alert variant="danger">{error}</Alert>}
                {successMessage && <Alert variant="success">{successMessage}</Alert>}

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Form.Group controlId="name" className="mb-3">
                        <Form.Label>Nom</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Votre nom"
                            isInvalid={!!errors.name}
                            {...register("name")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.name?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="email" className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Votre email"
                            isInvalid={!!errors.email}
                            {...register("email")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.email?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="subject" className="mb-3">
                        <Form.Label>Sujet</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Votre sujet"
                            isInvalid={!!errors.subject}
                            {...register("subject")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.subject?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="message" className="mb-3">
                        <Form.Label>Message</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={4}
                            placeholder="Votre message"
                            isInvalid={!!errors.message}
                            {...register("message")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.message?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button
                        type="submit"
                        variant="outline-primary"
                        className="mt-2"
                        disabled={status === "pending"}
                    >
                        {status === "pending" ? "Envoi..." : "Envoyer"}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    )
}

export default ContactPage
