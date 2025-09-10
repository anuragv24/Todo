import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos:{
        id:1,
        todo:"msg",
        completed:false,
    },
    // Placeholder function
    addTodo:(todo)=>{},
    updateTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    toggleTodo:(id)=>{},
    // default value of context....
})

export const TodoProvider= TodoContext.Provider

export  function useTodo(){
    return useContext(TodoContext)
}

/*
-> Why Use Placeholder Functions?
    *Avoids undefined errors if a component tries to use useTodo() before the provider is set.

    *Ensures consistency—all components expect the same object structure.

    *Improves code auto-completion and type safety.

    *Separates concerns—we define structure in createContext() and handle logic inside TodoProvider.
*/