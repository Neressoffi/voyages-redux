import { createSlice } from "@reduxjs/toolkit"

const storedTheme = localStorage.getItem("theme") || "light"

function applyTheme(mode) {
    document.documentElement.setAttribute("data-bs-theme", mode)
    localStorage.setItem("theme", mode)
}

const initialState = {
    mode: storedTheme,
}

applyTheme(storedTheme)

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        setTheme: (state, action) => {
            state.mode = action.payload
            applyTheme(action.payload)
        },
        toggleTheme: (state) => {
            const next = state.mode === "dark" ? "light" : "dark"
            state.mode = next
            applyTheme(next)
        },
    },
})

export const { setTheme, toggleTheme } = themeSlice.actions
export default themeSlice.reducer
