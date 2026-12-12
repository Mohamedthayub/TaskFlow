import {useState} from "react";
const Todo = () => {
    const [input,setInput] = useState("");
    const [todos, setTodos] = useState([]);
    const [todos2,setTodos2] = useState([]);

    const click = () => {
        if(input.length == 0){
            alert("input should not be Empty");
            return;
        }
        const newTodo = {
            id:Date.now(),
            task:input.trim(),
            completed:false
        }
        setTodos([...todos,newTodo]);
        setTodos2([...todos,newTodo]);
        setInput("");
    }
    const pendingToCompleted = (id) => {
        const convertCompleted = todos.map((todo) => {
            if(todo.id == id){
                 todo.completed = true
            }
            return todo;
        }) 
        setTodos(convertCompleted);
    }
    const deleteCompletedTasks = () => {
        const remainingTodos = todos.filter((todo) => !todo.completed);

        if (remainingTodos.length === todos.length) {
            alert("No Completed Tasks");
            return;
        }

        setTodos(remainingTodos);
    };
    const showPendingTasks = () => {
        const pendingTasks = todos.filter((todo) => {
            return todo.completed  != true
        });
        if(pendingTasks.length === 0){
            alert("No Pending Task");
            return;
        }
        setTodos2(pendingTasks);
    }
    const showCompletedTasks = () => {
        const completedTasks  = todos.filter((todo) => {
            return todo.completed == true
        });
        if(completedTasks.length === 0){
            alert("No Completed Tasks");
            return;
        }
        setTodos2(completedTasks)
    }
    const showAllTasks  = () => {
        const showAll = todos.map((todo) => {
            return todo ; 
        });
        setTodos2(showAll);
    }
    return (
        <div className="todo">
            <p>Total Task Count : {todos.length}</p>
            <div className="todo-input">
                <div>
                    <div className="input">
                        <label htmlFor="">Enter the task</label>
                        <input type="text" value={input}  onChange={(e) => setInput(e.target.value) }/>
                    </div>
                </div>
                <button onClick={click} className="add-btn">Add</button>
                <button className="delete-btn" onClick={() => deleteCompletedTasks()} >Delete Completedcea Tasks</button>
                <button className="pending-btn" onClick={() => showPendingTasks()}>show Pending Tasks</button>
                <button className="completed-btn" onClick={() => showCompletedTasks()}>Show Completed Tasks</button>
                <button className="show-all-tasks-btn" onClick={() => showAllTasks()}>Show all Tasks</button>
            </div>
            <div className="todo-container">
                {
                    todos2.map((todo) => {
                       return <div key={todo.id} className="todo-item" >
                            <span>{todo.task}</span>
                            {todo.completed ? <span className="completed">Completed</span>:<span className="pending" onClick={() => pendingToCompleted(todo.id)}>Pending</span>}
                        </div> 
                    })
                }
            </div>
        </div>
    )
}
export default Todo;

