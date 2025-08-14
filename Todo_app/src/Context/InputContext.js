import { createContext, useContext } from "react";

export const InputContext = createContext({
   Todos:[
    {
        id:1,
        todo:"message",
        completed:false
    }
   ],
   addTodo:(todo)=>{},
   editTodo:(id,todo)=>{},
   deleteTodo:(id)=>{},
   toggleComplete:(id)=>{}
});

export const InputContextProvider = InputContext.Provider

export default function InputContextAccess(){
    return useContext(InputContext)
}