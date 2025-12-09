import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [] // : task = { id, description, isDone }
};

const taskHandler = createSlice({
    name: "taskHandler",
    initialState,

    reducers: {
        // Adding new task
        insertTask: (state, action) => {
        state.tasks.push(action.payload);
        },

        //editing a task by id
        editTask: (state, action) => {
            const task = action.payload;
            const oldTask = state.tasks.find(t => t.id === task.id);
            if (oldTask){
                if (task.description !== undefined)
                    oldTask.description = task.description;
                if (task.isDone !== undefined)
                    oldTask.isDone = task.isDone;
            }
        }
    }
});

export const {insertTask, editTask} = taskHandler.actions;
export default taskHandler.reducer;