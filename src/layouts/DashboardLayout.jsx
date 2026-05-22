import { Card, Nav } from "react-bootstrap"
import { NavLink, Outlet } from "react-router-dom"

function DashboardLayout() {
    return (
        <section>
            <Card className="p-4 shadow-sm border-0 mb-4">
                <h1 className="mb-3">Tableau de bord admin</h1>
                <Nav variant="tabs">
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/dashboard/contacts" end>
                            Contacts
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/dashboard/users">
                            Utilisateurs
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/dashboard/destinations">
                            Destinations
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/dashboard/destinations/create">
                            Ajouter destination
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/dashboard/comments">
                            Commentaires
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
            </Card>
            <Outlet />
        </section>
    )
}

export default DashboardLayout
