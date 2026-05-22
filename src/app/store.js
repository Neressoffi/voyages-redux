import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../features/auth/authSlice"
import contactReducer from "../features/contact/contactSlice"
import usersReducer from "../features/users/usersSlice"
import destinationsReducer from "../features/destinations/destinationsSlice"
import favoritesReducer from "../features/favorites/favoritesSlice"
import commentsReducer from "../features/comments/commentsSlice"
import searchReducer from "../features/search/searchSlice"
import themeReducer from "../features/theme/themeSlice"

export const store = configureStore({
    reducer: {
        auth: authReducer,
        contact: contactReducer,
        users: usersReducer,
        destinations: destinationsReducer,
        favorites: favoritesReducer,
        comments: commentsReducer,
        search: searchReducer,
        theme: themeReducer,
    },
})
