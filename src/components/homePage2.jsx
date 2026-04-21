import { useState, useEffect } from "react";
import { Link,useNavigate } from 'react-router-dom'
export default function App() {
const navigate = useNavigate();

  const [filter, setFilter] = useState("all");
  const [tasks, settasks] = useState([]);

  useEffect(() => {
     (async () => {
      try {
        const req = await fetch("http://localhost:5000/tasks");
        const data = await req.json();
        settasks(data)

      } catch (err) {
        console.log(err);
      }
    })()
    
  },[]);

  const handleDelet= async (id)=>{
    try {
      settasks(pre => pre.filter(task=>task._id !== id));
      await fetch(`http://localhost:5000/tasks/${id}`, { method: 'DELETE' })
    }catch(e){
    console.error(e)
  }

  }
  const filteredtasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) =>
        filter === "completed"
          ? task.status === true
          : task.status === false
      );

  return (
    <div className="min-h-screen bg-linear-to-r from-blue-500 to-indigo-500 flex items-center justify-center p-6">

      <div className="bg-white/30 backdrop-blur-lg w-full max-w-6xl rounded-3xl p-3 sm:p-8 shadow-xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          <Link to="/">
            React To-Do List
          </Link>
        </h1>

        {/* Top Controls */}
        <div className="flex flex-wrap gap-4 justify-center mb-8 overflow-auto ">
          
          <Link to="/add2" >
            <button className="px-6 py-3 rounded-full bg-white/80 focus:outline-none w-72 text-black font-bold text-xl addbtn "

            >
              Add New To-Do
            </button>
          </Link>

          <div className="flex gap-3 flex-col button:flex-row">
            <button
              onClick={() => setFilter("all")}
              className={`filterButtons ${filter === "all"
                ? "bluebtn"
                : "whitebtn"
                }`}
            >
              All
            </button>

            <button
              onClick={() => setFilter("pending")}
              className={`filterButtons ${filter === "pending"
                ? "bluebtn"
                : "whitebtn"
                }`}
            >
              Pending
            </button>

            <button
              onClick={() => setFilter("completed")}
              className={`filterButtons ${filter === "completed"
                ? "bluebtn"
                : "whitebtn"
                }`}
            >
              Completed
            </button>
          </div>
        </div>

                
        {/* Tasks */}
        <div className="bg-white/80 rounded-2xl p-6 overflow-x-auto text-center ">
        { tasks.length===0 ? 
                 <h1 className="text-center font-bold text-gray-700 text-3xl"> no tasks yet</h1>
                 :
                //  table
          <table className="w-full ">
            <thead>
              <tr className="text-gray-700 font-semibold border-b p-4">
                <th className="trow">Task</th>
                <th className="trow">Description</th>
                <th className="trow">Category</th>
                <th className="trow">Date</th>
                <th className="trow">Priority</th>
                <th className="trow">Fulfillment</th>
                <th ></th>
                <th></th>
              </tr>
            </thead>
            <tbody className="">
              { filteredtasks.map((task) => (
                <tr key={task._id}
                  className="border-b last:border-none ">
                    {/* Task Name  */}
                  <td className="td py-4 font-medium">{task.TaskName}</td>
                  {/* Description */}
                  <td className=" td max-w-xs ">{task.Description}</td>
                    {/* Category */}
                  <td>{task.Category}</td>
                    {/* Date */}
                  <td className="td overflow-hidden">{new Date(task.Date).toLocaleString("en-IN",{
                      day: "2-digit",
                      month: "short",
                      year: "2-digit",
                      hour:"numeric",
                      hour12: true,
                      minute:"2-digit",
                  })}</td>
                    {/* Priority */}
                  <td className={`td`}>
                    <span
                      className={`td py-1 rounded-full text-sm ${task.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-green-100 text-green-600"
                        }`}
                    >
                      {task.priority}
                    </span>

                  </td>
                    {/* Fulfillment */}
                  <td className="td">
                    <div className="w-24 bg-gray-300 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${task.fullfilment}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {task.fullfilment}%
                    </span>
                  </td>
                  {/* Edit Button */}
                  <td className="td  ">
                    <button onClick={() => navigate(`/add2/${task._id}`, { state: task })}
                      className="opbtn bg-green-500 hover:bg-green-600 transition"
                    >
                      Edit
                    </button>

                  </td>
                  {/* Delete Button */}
                  <td className="td">
                      <button onClick={()=> handleDelet(task._id)}
                        className="opbtn bg-red-600 hover:bg-red-700 transition">
                          Delete
                        </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          }
        </div>

      </div>
    </div>
  );
}