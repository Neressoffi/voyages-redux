import { createBrowserRouter, Navigate } from "react-router-dom"
import MainLayout from "../layouts/MainLayout"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import NotFoundPage from "../pages/NotFoundPage"
import DestinationsPage from "../pages/DestinationsPage"
import DestinationDetailPage from "../pages/DestinationDetailPage"
import SearchPage from "../pages/SearchPage"
import ContactPage from "../pages/ContactPage"
import LoginPage from "../pages/LoginPage"
import RegisterPage from "../pages/RegisterPage"
import ProfilePage from "../pages/ProfilePage"
import ProtectedRoute from "../components/ProtectedRoute"
import AdminRoute from "../components/AdminRoute"
import DashboardLayout from "../layouts/DashboardLayout"
import DashboardContactsPage from "../pages/DashboardContactsPage"
import DashboardUsersPage from "../pages/DashboardUsersPage"
import DashboardDestinationsListPage from "../pages/DashboardDestinationsListPage"
import DashboardDestinationsCreatePage from "../pages/DashboardDestinationsCreatePage"
import DashboardCommentsPage from "../pages/DashboardCommentsPage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <NotFoundPage />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "about", element: <AboutPage /> },
            { path: "destinations", element: <DestinationsPage /> },
            { path: "destinations/:slug", element: <DestinationDetailPage /> },
            { path: "search", element: <SearchPage /> },
            { path: "contact", element: <ContactPage /> },
            { path: "login", element: <LoginPage /> },
            { path: "register", element: <RegisterPage /> },
            {
                path: "profile",
                element: (
                    <ProtectedRoute>
                        <ProfilePage />
                    </ProtectedRoute>
                ),
            },
            {
                path: "dashboard",
                element: (
                    <AdminRoute>
                        <DashboardLayout />
                    </AdminRoute>
                ),
                children: [
                    { index: true, element: <Navigate to="contacts" replace /> },
                    { path: "contacts", element: <DashboardContactsPage /> },
                    { path: "users", element: <DashboardUsersPage /> },
                    { path: "destinations", element: <DashboardDestinationsListPage /> },
                    {
                        path: "destinations/create",
                        element: <DashboardDestinationsCreatePage />,
                    },
                    { path: "comments", element: <DashboardCommentsPage /> },
                ],
            },
            { path: "*", element: <NotFoundPage /> },
        ],
    },
])

export default router
