import { useEffect, useState } from "react";


function Main () {
    const [todos,setTodos] = useState([]);
    const [task ,setTask] = useState("");

    const handlesubmit = async() => {
        setTodos([...todos, task ]);
    }
     useEffect(() => {
        console.log("task is ",task);
     },[todos]);

    return ( 
        <>
        <div className="App" style={{textAlign: "center" , marginTop: "50px"}}>
      <h2>My Todo App</h2>

      <input type='text' placeholder='Enter a task'
      value={task}
      onClick={(e) =>setTask(e.target.value)}
      style={{
        padding: "10px",
        width: "300px",
        borderRadius: "5px",
        border: "1px solid #ccc" 
      }}/>


      <button
      style={{
        padding: "10px 15px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          backgroundColor: "#1c5988ff",
          color: "white",
          cursor: "pointer",
          marginLeft: "10px"

      }}>Add task</button>

    </div>
        </>
     );
}

export default Main ;