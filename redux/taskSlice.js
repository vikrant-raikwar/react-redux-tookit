import {createSlice} from "@reduxjs/toolkit"
const initialState = {
    tasks: [{ id: 1, name: "Hellow dadad", completed: false }]
}

export const taskSlice = createSlice({
    name:"tasks",
    initialState,
    reducers: {
        addTask: (state, action) => {
            state.tasks.push({
                id: Date.now(),
                name: action.payload,
                completed: false
            })
        },

        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(
                task => task.id !== action.payload
            )
        },
        completeTask:(state,action)=>{
            const task = state.tasks.find(
                task => task.id === action.payload.id
            )

            if (task) {
                task.completed = action.payload.isCompleted
            }
        }
    }
})

export const {addTask,deleteTask,completeTask} = taskSlice.actions;
export default taskSlice.reducer;