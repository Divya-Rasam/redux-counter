// 👉 The store is the “big box” holding all your app state.

import { configureStore } from '@reduxjs/toolkit'       // configureStore = easy way to create a Redux store (modern Redux).
import counterReducer from './features/counter/counterSlice'         // Import your counter feature’s reducer (the rules for changing counter state).

export const store = configureStore({
    reducer: {
        counter: counterReducer,
    }
})










