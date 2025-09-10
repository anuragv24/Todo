import { useEffect, useState } from "react";
import { TodoProvider } from "./context";
import "./App.css";
import Todoform from "./components/Todoform";
import Todoitem from "./components/Todoitem";

function App() {
  const [todos, setTodos] = useState([]); // array so that iteration can be done easily.

  const addTodo = (todo) => {
    // setTodos(todo)  ..... overwrite the exsting todos

    setTodos((prev) => [...prev, { ...todo, id: Date.now() }]);
    /*
    Here prev is current todos (array of todo).
    [] this is a new array in whichg we are copying prev through ...prev and adding new todo object.
    Here {} is a new object in which we are copying property of todo that is passed through ...todo and then modifying it's id.
    When this all thing will be done setTodos() will update the state of todos.
    */
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };
  // prev-> previous todo array...Apply map on prev....prevTodo -> indivdual todo within todo array.... find todo with required id if found then apply chnges otherwise same

  const deleteTodo = (id) => {
    // console.log("deleted")
    // console.log(id);

    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  // filter() creates a new array and will assign it to setTodos...condition all the prev ele(todo) except with given id one

  const toggleTodo = (id) => {
    // console.log(id);

    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  // storing todo data in local storage(browser)...
  // In local storage data is stored in string format... to use we have to parse it into JSON...
  // Data is stored in key-value pair
  // Till the time project is not connect to server; local storage can be used easily because all data lies in browser

  // Getting data from local storage
  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));

    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  // Setting data in local storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, deleteTodo, updateTodo, toggleTodo }}
    >
      <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 min-h-screen flex items-start py-10 px-4 rounded-lg">
        <div className="w-full max-w-3xl mx-auto shadow-2xl rounded-2xl bg-white/20 backdrop-blur p-6 text-white">
          <h1 className="text-3xl font-extrabold text-center mb-8">
            Manage Your Todos
          </h1>
          <div className="mb-6">
            {/* Todo form goes here */}
            <Todoform />
          </div>
          <hr className="border-gray-700 mb-6" />
          {todos.length === 0 ? (
            <p className="text-gray-400 text-center italic">
              No todos yet. Add your first task 
            </p>
          ) : (
            <div className="flex flex-wrap gap-y-3">
              {todos.map((todo) => (
                <div key={todo.id} 
                className="w-full transition-all duration-200">

                  <Todoitem todo={todo} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
