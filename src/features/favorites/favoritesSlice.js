import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"
import { normalizeList } from "../../utils/apiHelpers"

const initialState = {
    favorites: [],
    status: "waiting",
    error: null,
}

export const fetchFavorites = createAsyncThunk(
    "favorites/fetchFavorites",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/favorites/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const storeFavorite = createAsyncThunk(
    "favorites/storeFavorite",
    async (destinationId, { rejectWithValue }) => {
        try {
            return await apiRequest("/favorites/store.php", {
                method: "POST",
                body: JSON.stringify({ destination_id: destinationId }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const deleteFavorite = createAsyncThunk(
    "favorites/deleteFavorite",
    async (destinationId, { rejectWithValue }) => {
        try {
            return await apiRequest("/favorites/delete.php", {
                method: "POST",
                body: JSON.stringify({ destination_id: destinationId }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFavorites.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(fetchFavorites.fulfilled, (state, action) => {
                state.status = "success"
                const data = action.payload
                state.favorites = normalizeList(data, ["favorites", "data"])
            })
            .addCase(fetchFavorites.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(storeFavorite.fulfilled, (state, action) => {
                state.status = "success"
                const item = action.payload?.favorite || action.payload
                if (item && !state.favorites.find((f) => String(f.destination_id || f.id) === String(item.destination_id || item.id))) {
                    state.favorites.push(item)
                }
            })
            .addCase(deleteFavorite.fulfilled, (state, action) => {
                state.status = "success"
                const destId = action.meta.arg
                state.favorites = state.favorites.filter(
                    (f) =>
                        String(f.destination_id ?? f.destination?.id ?? f.id) !==
                        String(destId)
                )
            })
    },
})

export default favoritesSlice.reducer
