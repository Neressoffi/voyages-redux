import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"
import { normalizeList } from "../../utils/apiHelpers"

const initialState = {
    destinations: [],
    regions: [],
    selectedDestination: null,
    status: "waiting",
    error: null,
    successMessage: null,
}

export const fetchRegions = createAsyncThunk(
    "destinations/fetchRegions",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/regions/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchDestinations = createAsyncThunk(
    "destinations/fetchDestinations",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/destinations/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchDestinationBySlug = createAsyncThunk(
    "destinations/fetchDestinationBySlug",
    async (slug, { rejectWithValue }) => {
        try {
            return await apiRequest(
                `/destinations/show.php?slug=${encodeURIComponent(slug)}`
            )
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchDestinationsByRegion = createAsyncThunk(
    "destinations/fetchDestinationsByRegion",
    async (region, { rejectWithValue }) => {
        try {
            return await apiRequest(
                `/destinations/by-region.php?region=${encodeURIComponent(region)}`
            )
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const storeDestination = createAsyncThunk(
    "destinations/storeDestination",
    async (destinationData, { rejectWithValue }) => {
        try {
            return await apiRequest("/destinations/store.php", {
                method: "POST",
                body: JSON.stringify(destinationData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const deleteDestination = createAsyncThunk(
    "destinations/deleteDestination",
    async (id, { rejectWithValue }) => {
        try {
            return await apiRequest("/destinations/delete.php", {
                method: "POST",
                body: JSON.stringify({ id }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const destinationsSlice = createSlice({
    name: "destinations",
    initialState,
    reducers: {
        clearDestinationMessages: (state) => {
            state.error = null
            state.successMessage = null
        },
        clearSelectedDestination: (state) => {
            state.selectedDestination = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRegions.fulfilled, (state, action) => {
                state.regions = normalizeList(action.payload, [
                    "regions",
                    "data",
                ])
            })
            .addCase(fetchDestinations.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(fetchDestinations.fulfilled, (state, action) => {
                state.status = "success"
                state.destinations = normalizeList(action.payload, [
                    "destinations",
                    "data",
                ])
            })
            .addCase(fetchDestinations.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(fetchDestinationBySlug.pending, (state) => {
                state.status = "pending"
                state.error = null
                state.selectedDestination = null
            })
            .addCase(fetchDestinationBySlug.fulfilled, (state, action) => {
                state.status = "success"
                const data = action.payload
                state.selectedDestination = data?.destination || data
            })
            .addCase(fetchDestinationBySlug.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
                state.selectedDestination = null
            })
            .addCase(fetchDestinationsByRegion.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(fetchDestinationsByRegion.fulfilled, (state, action) => {
                state.status = "success"
                state.destinations = normalizeList(action.payload, [
                    "destinations",
                    "data",
                ])
            })
            .addCase(fetchDestinationsByRegion.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(storeDestination.pending, (state) => {
                state.status = "pending"
                state.error = null
                state.successMessage = null
            })
            .addCase(storeDestination.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message ||
                    "Destination créée avec succès"
            })
            .addCase(storeDestination.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(deleteDestination.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(deleteDestination.fulfilled, (state, action) => {
                state.status = "success"
                const deletedId = action.meta.arg
                state.destinations = state.destinations.filter(
                    (d) => String(d.id) !== String(deletedId)
                )
                state.successMessage =
                    action.payload?.message || "Destination supprimée"
            })
            .addCase(deleteDestination.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
    },
})

export const { clearDestinationMessages, clearSelectedDestination } =
    destinationsSlice.actions

export default destinationsSlice.reducer
