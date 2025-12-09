import { configureStore } from "@reduxjs/toolkit";
import taskHandler from './taskHandler'

export const store = configureStore({
    reducer: {
        taskHandler: taskHandler
    }
})