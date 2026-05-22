import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"
import { normalizeList } from "../../utils/apiHelpers"
const initialState = {
    results: [],
    keyword: "",
    region: "",
    status: "waiting",
    error: null,
}

function filterByKeyword(destinations, keyword) {
    if (!keyword) return destinations
    const k = keyword.toLowerCase()
    return destinations.filter(
        (d) =>
            d.name?.toLowerCase().includes(k) ||
            d.capital?.toLowerCase().includes(k) ||
            d.slug?.toLowerCase().includes(k)
    )
}

export const runSearch = createAsyncThunk(
    "search/runSearch",
    async ({ keyword, region }, { rejectWithValue }) => {
        try {
            let destinations
            if (region) {
                const data = await apiRequest(
                    `/destinations/by-region.php?region=${encodeURIComponent(region)}`
                )
                destinations = normalizeList(data, ["destinations", "data"])
            } else {
                const data = await apiRequest("/destinations/index.php")
                destinations = normalizeList(data, ["destinations", "data"])
            }
            return {
                results: filterByKeyword(destinations, keyword),
                keyword: keyword || "",
                region: region || "",
            }
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const searchSlice = createSlice({
    name: "search",
    initialState,
    reducers: {
        clearSearch: (state) => {
            state.results = []
            state.keyword = ""
            state.region = ""
            state.error = null
            state.status = "waiting"
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(runSearch.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(runSearch.fulfilled, (state, action) => {
                state.status = "success"
                state.results = action.payload.results
                state.keyword = action.payload.keyword
                state.region = action.payload.region
            })
            .addCase(runSearch.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
    },
})

export const { clearSearch } = searchSlice.actions
export default searchSlice.reducer
