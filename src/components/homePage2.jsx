import { useState, useEffect } from "react";
import { Link,useNavigate } from 'react-router-dom'
export default function App() {
const navigate = useNavigate();

  const [filter, setFilter] = useState("all");
  const [tasks, settasks] = useState([]);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const req = await fetch("http://localhost:5000/tasks");
        const data = await req.json();
        settasks(data)

      } catch (err) {
        console.log(err);
      }
    };
    fetchTask();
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

      <div className="bg-white/30 backdrop-blur-lg w-full max-w-6xl rounded-3xl p-8 shadow-xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          <Link to="/">
            React To-Do List
          </Link>
        </h1>

        {/* Top Controls */}
        <div className="flex flex-wrap gap-4 justify-center mb-8 overflow-auto">
          <Link to="/add2" >
            <button className="px-6 py-3 rounded-full bg-white/80 focus:outline-none w-72 text-black font-bold text-xl "

            >
              Add New To-Do
            </button>
          </Link>

          <div className="flex gap-3 ">
            <button
              onClick={() => setFilter("all")}
              className={`filterButtons ${filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
                }`}
            >
              All
            </button>

            <button
              onClick={() => setFilter("pending")}
              className={`filterButtons ${filter === "pending"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
                }`}
            >
              Pending
            </button>

            <button
              onClick={() => setFilter("completed")}
              className={`filterButtons ${filter === "completed"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
                }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/80 rounded-2xl p-6 overflow-x-auto text-center ">
          <table className="w-full  ">
            <thead>
              <tr className="text-gray-700 font-semibold border-b ">
                <th className="py-3">Task</th>
                <th>Description</th>
                <th>Category</th>
                <th >Date</th>
                <th>Priority</th>
                <th>Fulfillment</th>
                <th ></th>
                <th></th>
              </tr>
            </thead>
            <tbody className="">
              {filteredtasks.map((task) => (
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
                  <td className="td">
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
                      className="opbtn"
                    >
                      Edit
                    </button>

                  </td>
                  {/* Delete Button */}
                  <td className="td">
                      <button onClick={()=> handleDelet(task._id)}
                        className="opbtn">
                          Delet
                        </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}