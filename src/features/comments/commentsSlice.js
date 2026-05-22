import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"
import { normalizeList } from "../../utils/apiHelpers"

const initialState = {
    destinationComments: [],
    userComments: [],
    adminComments: [],
    status: "waiting",
    error: null,
    successMessage: null,
}

export const fetchCommentsByDestination = createAsyncThunk(
    "comments/fetchCommentsByDestination",
    async (destinationId, { rejectWithValue }) => {
        try {
            return await apiRequest(
                `/comments/index.php?destination_id=${encodeURIComponent(destinationId)}`
            )
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchCommentsByUser = createAsyncThunk(
    "comments/fetchCommentsByUser",
    async (userId, { rejectWithValue }) => {
        try {
            return await apiRequest(
                `/comments/index.php?user_id=${encodeURIComponent(userId)}`
            )
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchAllComments = createAsyncThunk(
    "comments/fetchAllComments",
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest("/comments/index.php")
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const storeComment = createAsyncThunk(
    "comments/storeComment",
    async (commentData, { rejectWithValue }) => {
        try {
            return await apiRequest("/comments/store.php", {
                method: "POST",
                body: JSON.stringify(commentData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const deleteComment = createAsyncThunk(
    "comments/deleteComment",
    async (id, { rejectWithValue }) => {
        try {
            return await apiRequest("/comments/delete.php", {
                method: "POST",
                body: JSON.stringify({ id }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const commentsSlice = createSlice({
    name: "comments",
    initialState,
    reducers: {
        clearCommentMessages: (state) => {
            state.error = null
            state.successMessage = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCommentsByDestination.fulfilled, (state, action) => {
                state.destinationComments = normalizeList(action.payload, [
                    "comments",
                    "data",
                ])
            })
            .addCase(fetchCommentsByUser.fulfilled, (state, action) => {
                state.userComments = normalizeList(action.payload, ["comments", "data"])
            })
            .addCase(fetchAllComments.fulfilled, (state, action) => {
                state.adminComments = normalizeList(action.payload, ["comments", "data"])
            })
            .addCase(storeComment.pending, (state) => {
                state.status = "pending"
                state.error = null
            })
            .addCase(storeComment.fulfilled, (state, action) => {
                state.status = "success"
                state.successMessage =
                    action.payload?.message || "Commentaire publié"
            })
            .addCase(storeComment.rejected, (state, action) => {
                state.status = "error"
                state.error = action.payload
            })
            .addCase(deleteComment.fulfilled, (state, action) => {
                const deletedId = action.meta.arg
                state.adminComments = state.adminComments.filter(
                    (c) => String(c.id) !== String(deletedId)
                )
                state.destinationComments = state.destinationComments.filter(
                    (c) => String(c.id) !== String(deletedId)
                )
                state.userComments = state.userComments.filter(
                    (c) => String(c.id) !== String(deletedId)
                )
                state.successMessage =
                    action.payload?.message || "Commentaire supprimé"
            })
    },
})

export const { clearCommentMessages } = commentsSlice.actions
export default commentsSlice.reducer
