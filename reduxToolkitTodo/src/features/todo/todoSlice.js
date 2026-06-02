import { createSlice, nanoid } from "@reduxjs/toolkit" 
// createSlice is a function that accepts an initial state, an object full of reducer functions, and a slice name. It automatically generates action creators and action types that correspond to the reducers and state.
// nanoid is a function that generates a unique ID. It is used to create unique IDs for the todo items.

const initialState = {
  todos: [
    { id: "1", title: "Learn React" },
    { id: "2", title: "Learn Redux" },
    { id: "3", title: "Learn Redux Toolkit" },
  ]
};

export const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers:{
        addTodo:(state, action)=>{
            const todo ={
                id:nanoid(),
                title: action.payload,
            }
            state.todos.push(todo); 
        },
        removeTodo:(state, action)=>{
            state.todos = state.todos.filter((todo)=>todo.id != action.payload)
        },
        updateTodo:(state, action)=>{
            const {id, title} = action.payload;
            const existingTodo = state.todos.find((todo)=>todo.id === id);
            if(existingTodo){
                existingTodo.title = title;
            }
        }
    }
})

export const {addTodo, removeTodo, updateTodo} = todoSlice.actions
export default todoSlice.reducer