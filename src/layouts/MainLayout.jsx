import { Container } from "react-bootstrap"
import { Outlet } from "react-router-dom"
import { useSelector } from "react-redux"
import Navbar from "../components/Navbar"

function MainLayout() {
    const { mode } = useSelector((state) => state.theme)

    return (
        <div data-bs-theme={mode}>
            <Navbar />
            <Container className="py-4">
                <Outlet />
            </Container>
        </div>
    )
}

export default MainLayout
