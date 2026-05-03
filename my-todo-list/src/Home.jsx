import { useEffect, useState } from "react";
import axios from 'axios';
import { BsCircleFill, BsFillCheckCircleFill, BsFillTrashFill } from 'react-icons/bs';
import Create from "./Create";

function Home() {
    const [todos, setTodos] = useState([]);

    const loadTodos = () => {
        axios.get('http://localhost:3001/get')
            .then(result => setTodos(Array.isArray(result.data) ? result.data : []))
            .catch(err => console.log(err))
    }

    useEffect(() => {
        loadTodos()
    }, [])

    const handleAdd = () => {
        loadTodos()
    }

    const handleUpdate = (id) => {
        axios.put(`http://localhost:3001/update/${id}`)
            .then(() => loadTodos())
            .catch(err => console.log(err))
    }

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3001/delete/${id}`)
            .then(() => loadTodos())
            .catch(err => console.log(err))
    }

  return (
        <div className="home">
                <h2>Todo List</h2>
                <Create onAdd={handleAdd} />
        {
            todos.length === 0 ? <div><h2>No Record</h2></div> :
            todos.map((todo, index) => {
                return (
                    <div key={todo._id || index} className="task">
                        <div className="checkbox" onClick={() => handleUpdate(todo._id)}>
                            {todo.done ? <BsFillCheckCircleFill className="icon" /> : <BsCircleFill className="icon" />}
                            <p className={todo.done ? 'line_through' : ''}>{todo.task}</p>
                        </div>
                        <div>
                            <span onClick={() => handleDelete(todo._id)}>
                                <BsFillTrashFill className="icon" />
                            </span>
                        </div>
                    </div>
                )
            })
        }
    </div>
  );
}

export default Home;