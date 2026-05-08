import { handleAddTodo } from "../helper";
import { TodoContext } from "../context/TodoContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

function Form() {
  const { todo, setTodo, todos, setTodos, updateMode } =
    useContext(TodoContext);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    handleAddTodo(e, todo, setTodo, todos, setTodos, navigate);
  ;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-2xl bg-white shadow-xl space-y-6 border border-gray-100"
      >
        
        <h2 className="text-3xl font-semibold text-center text-gray-800">
          {updateMode ? "Update Task" : "Create Task"}
        </h2>

        {/* Title */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            value={todo.title}
            onChange={(e) =>
              setTodo({ ...todo, title: e.target.value })
            }
            className="peer w-full px-4 py-3 bg-transparent text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
          <label className="absolute left-4 top-3 text-gray-500 text-sm transition-all 
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-base 
            peer-placeholder-shown:text-gray-400
            peer-focus:top-[-10px] peer-focus:text-sm peer-focus:text-blue-500
            bg-white px-1 rounded">
            Title
          </label>
        </div>

        {/* Description */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            value={todo.description}
            onChange={(e) =>
              setTodo({ ...todo, description: e.target.value })
            }
            className="peer w-full px-4 py-3 bg-transparent text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
          />
          <label className="absolute left-4 top-3 text-gray-500 text-sm transition-all 
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-base 
            peer-placeholder-shown:text-gray-400
            peer-focus:top-[-10px] peer-focus:text-sm peer-focus:text-purple-500
            bg-white px-1 rounded">
            Description
          </label>
        </div>

        {/* Date Time */}
        <input
          type="datetime-local"
          value={todo.dateTime}
          onChange={(e) =>
            setTodo({ ...todo, dateTime: e.target.value })
          }
          className="w-full px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition"
        />

        {/* Button */}
        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
            updateMode
              ? "bg-gradient-to-r from-yellow-400 to-orange-500 hover:scale-[1.03]"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-[1.03]"
          }`}
        >
          {updateMode ? "Update Task" : "Add Task"}
        </button>

      </form>
    </div>
  );
}

export default Form;