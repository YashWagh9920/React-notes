import { createSlice , nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos : []
}


export const todoSlice = createSlice({
    name : "Todo" ,
    initialState,
    reducers : {
        addTodo : (state,action)=>{
            const todo = {
                id : nanoid(),
                todo : action.payload,
                iscompleted : false 
            }
            state.todos.push(todo)
        },
        deleteTodo : (state,action)=>{
            state.todos = state.todos.filter((todo)=> todo.id !== action.payload )
        },
        updateTodo : (state,action)=>{
            state.todos = state.todos.map((todo)=> todo.id === action.payload.id ? { ...todo, todo: action.payload.todo } :todo)
        },
        completedStatus : (state,action)=>{
            state.todos = state.todos.map((todo)=> todo.id === action.payload ? { ...todo, iscompleted : !todo.iscompleted } : todo)
        }
        
    }
})

export const {addTodo,deleteTodo,updateTodo,completedStatus} = todoSlice.actions

export default todoSlice.reducer 