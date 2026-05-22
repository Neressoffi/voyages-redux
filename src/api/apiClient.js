const API_URL = "https://qyklv804.webmo.me/api"

export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("token")

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    }

    if (token) {
        headers["X-Auth-Token"] = token
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(data?.message || "Une erreur est survenue")
    }

    return data
}
