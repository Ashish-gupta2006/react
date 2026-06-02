import { useState } from 'react'
import AddTodo from './componets/addTodos.jsx'
import Todos from './componets/todo.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2 className='text-3xl p-4 text-center bg-amber-500'>Learn about ReduxToolkit Using Todo App </h2>
      <AddTodo />
      
      <Todos />
    </>
  ) 
}

export default App
