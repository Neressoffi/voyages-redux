import { useEffect } from "react"
import { Card, Table, Alert, Spinner } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { fetchContacts } from "../features/contact/contactSlice"

function DashboardContactsPage() {
    const dispatch = useDispatch()
    const { contacts, status, error } = useSelector((state) => state.contact)

    useEffect(() => {
        dispatch(fetchContacts())
    }, [dispatch])

    return (
        <Card className="p-4 shadow-sm border-0">
            <h2 className="mb-3">Contacts</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            {status === "pending" && (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            )}

            {status !== "pending" && contacts.length === 0 && (
                <p className="text-muted mb-0">Aucun contact pour le moment.</p>
            )}

            {contacts.length > 0 && (
                <Table responsive striped hover className="mb-0">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Sujet</th>
                            <th>Message</th>
                            <th>User ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contacts.map((contact) => (
                            <tr key={contact.id ?? `${contact.email}-${contact.subject}`}>
                                <td>{contact.name}</td>
                                <td>{contact.email}</td>
                                <td>{contact.subject}</td>
                                <td>{contact.message}</td>
                                <td>{contact.user_id ?? "—"}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Card>
    )
}

export default DashboardContactsPage
