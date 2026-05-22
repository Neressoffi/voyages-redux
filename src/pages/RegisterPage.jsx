import { Button, Card, Alert, Form } from "react-bootstrap"
import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { registerUser } from "../features/auth/authSlice"
import { getDiceBearAvatar } from "../utils/dicebear"

const registerSchema = yup.object({
  username: yup
    .string()
    .required("Le login est obligatoire")
    .min(4, "Le login doit avoir 4 caractères minimum"),
  password: yup
    .string()
    .required("Le mot de passe est obligatoire")
    .matches(/[a-z]/, "Le mot de passe doit avoir au moins une minuscule")
    .matches(/[A-Z]/, "Le mot de passe doit avoir au moins une majuscule")
    .matches(/[0-9]/, "Le mot de passe doit avoir au moins un chiffre")
    .matches(/[^a-zA-Z0-9]/, "Le mot de passe doit avoir au moins un caractère spécial")
    .min(8, "Le mot de passe doit avoir 8 caractères minimum"),
  email: yup
    .string()
    .required("L'email est obligatoire")
    .email("Le format de l'email est invalide"),
  firstName: yup
    .string()
    .required("Le prénom est obligatoire"),
  lastName: yup
    .string()
    .required("Le nom est obligatoire"),
  gender: yup
    .string()
    .nullable(),
})

function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { error } = useSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      email: "",
      firstName: "",
      lastName: "",
      gender: "",
    },
  })

  const username = watch("username")
  const avatarPreview = username ? getDiceBearAvatar(username) : null

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        avatar: getDiceBearAvatar(data.username),
      }
      await dispatch(registerUser(payload)).unwrap()
      navigate("/login")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <Card className="mx-auto w-75 shadow-sm border-0">
      <Card.Body>
        <h1 className="mb-3 pb-3 border-bottom">Inscription</h1>

        {error && (
          <Alert variant="danger">{error}</Alert>
        )}

        {avatarPreview && (
          <div className="text-center mb-4">
            <img
              src={avatarPreview}
              alt="Aperçu avatar"
              className="rounded-circle"
              style={{ width: "80px", height: "80px" }}
            />
          </div>
        )}

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group controlId="username" className="mb-3">
            <Form.Label>Login</Form.Label>
            <Form.Control
              type="text"
              placeholder="Votre login"
              isInvalid={!!errors.username}
              {...register("username")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.username?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="password" className="mb-3">
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control
              type="password"
              placeholder="Votre mot de passe"
              isInvalid={!!errors.password}
              {...register("password")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.password?.message}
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

          <Form.Group controlId="firstName" className="mb-3">
            <Form.Label>Prénom</Form.Label>
            <Form.Control
              type="text"
              placeholder="Votre prénom"
              isInvalid={!!errors.firstName}
              {...register("firstName")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.firstName?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="lastName" className="mb-3">
            <Form.Label>Nom</Form.Label>
            <Form.Control
              type="text"
              placeholder="Votre nom"
              isInvalid={!!errors.lastName}
              {...register("lastName")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.lastName?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="gender" className="mb-3">
            <Form.Label>Genre</Form.Label>
            <Form.Select {...register("gender")}>
              <option value="" disabled>
                ...
              </option>
              <option value="homme">Homme</option>
              <option value="femme">Femme</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" variant="outline-primary" className="mt-2">
            Inscription
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default RegisterPage
