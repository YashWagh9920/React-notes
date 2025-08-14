import { createContext, useContext } from "react";


export const TodoContext = createContext({
   Todo:[
    {
    id:123,
    task:"",
    isCompleted:false
   }
],
   addTodo :(Todo)=>{},
   editTodo :(id,Todo)=>{},
   deleteTodo :(id)=>{},
   changeValueOfCompleted:(id)=>{}
});

export const TodoContextProvider = TodoContext.Provider

export default function TodoContextAccess(){
    return useContext(TodoContext)
};