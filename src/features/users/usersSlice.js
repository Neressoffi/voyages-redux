import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"

const initialState = {
    users: [],
    status: "waiting",
    error: null,
    successMessage: null,
}

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/users/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const updateUserProfile = createAsyncThunk(
    "users/updateUserProfile",
    async (profileData, { rejectWithValue }) => {
        try {
            return await apiRequest("/users/update.php", {
                method: "POST",
                body: JSON.stringify(profileData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const updateUserPassword = createAsyncThunk(
    "users/updateUserPassword",
    async (passwordData, { rejectWithValue }) => {
        try {
            return await apiRequest("/users/password.php", {
                method: "POST",
                body: JSON.stringify(passwordData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const adminUpdateUserPassword = createAsyncThunk(
    "users/adminUpdateUserPassword",
    async (data, { rejectWithValue }) => {
        try {
            return await apiRequest("/users/admin-password.php", {
                method: "POST",
                body: JSON.stringify(data),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        clearUserMessages: (state) => {
            state.error = null
            state.successMessage = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = "success"
                const data = action.payload
                state.users = Array.isArray(data)
                    ? data
                    : data?.users || data?.data || []
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message || "Profil mis à jour"
            })
            .addCase(updateUserProfile.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(updateUserPassword.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message || "Mot de passe mis à jour"
            })
            .addCase(updateUserPassword.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(adminUpdateUserPassword.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message || "Mot de passe utilisateur mis à jour"
            })
            .addCase(adminUpdateUserPassword.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
    },
})

export const { clearUserMessages } = usersSlice.actions
export default usersSlice.reducer
