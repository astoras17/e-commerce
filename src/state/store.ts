import { configureStore } from "@reduxjs/toolkit";
import counteReducer from "./counter/counterSlice"

const store = configureStore({
 reducer: {
    counter: counteReducer,
 },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;