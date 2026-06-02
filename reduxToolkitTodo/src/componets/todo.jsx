import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../features/todo/todoSlice.js";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  return (
    <div className=" m-4">
      <div className="text-center  text-3xl font-normal text-amber-500">
        <h2>My Todos</h2>
      </div>
      <ul className="list-none ">
        {todos.map((todo) => (
          <li
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
            key={todo.id}
          >
            {editId === todo.id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="bg-gray-700 text-white px-2 py-1 rounded"
              />
            ) : (
              <div className="text-white">{todo.title}</div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-white bg-red-500 border-0 py-1 px-4 rounded"
              >
                Delete
              </button>

              {editId === todo.id ? (
                <button
                  onClick={() => {
                    dispatch(
                      updateTodo({
                        id: todo.id,
                        title: editTitle,
                      }),
                    );

                    setEditId(null);
                    setEditTitle("");
                  }}
                  className="text-white bg-green-500 border-0 py-1 px-4 rounded"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditTitle(todo.title);
                  }}
                  className="text-white bg-blue-500 border-0 py-1 px-4 rounded"
                >
                  Edit
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todos;
