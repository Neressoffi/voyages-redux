import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"

const initialState = {
    contacts: [],
    status: "waiting",
    error: null,
    successMessage: null,
}

export const storeContact = createAsyncThunk(
    "contact/storeContact",
    async (contactData, { rejectWithValue }) => {
        try {
            return await apiRequest("/contact/store.php", {
                method: "POST",
                body: JSON.stringify(contactData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchContacts = createAsyncThunk(
    "contact/fetchContacts",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/contact/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const contactSlice = createSlice({
    name: "contact",
    initialState,
    reducers: {
        clearContactMessages: (state) => {
            state.error = null
            state.successMessage = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(storeContact.pending, (state) => {
                state.status = "pending"
                state.error = null
                state.successMessage = null
            })
            .addCase(storeContact.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message || "Message envoyé avec succès"
            })
            .addCase(storeContact.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(fetchContacts.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.status = "success"
                const data = action.payload
                state.contacts = Array.isArray(data)
                    ? data
                    : data?.contacts || data?.data || []
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
    },
})

export const { clearContactMessages } = contactSlice.actions
export default contactSlice.reducer
