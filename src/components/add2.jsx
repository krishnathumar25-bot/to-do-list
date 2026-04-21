
import  { useEffect } from "react";
import { Link,useLocation,useNavigate } from "react-router-dom";
import { useForm, } from "react-hook-form"


function add2() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullfilment: 0,
    }
  })
   
  const location = useLocation();
  const existingTask = location.state;
  const localDate = existingTask ? new Date(existingTask.Date) : new Date();


  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
  

  useEffect(() => {
    if (existingTask) {
      reset({
        TaskName: existingTask.TaskName,
        Description: existingTask.Description,
        Category: existingTask.Category,
        Date: localDate.toISOString().slice(0, 16),
        priority: existingTask.priority,
        fullfilment: existingTask.fullfilment,
      });
    }
  }, [existingTask, reset]);

  const onSubmit = async (data) => {
    try{
     if (existingTask) {
      await fetch(`http://localhost:5000/tasks/${existingTask._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        
      });
    } else{

      await fetch("http://localhost:5000/tasks",{
        method:"POST",
        headers: {"Content-Type": "application/json", },
        body: JSON.stringify(data), 
      });

    }   
    alert(`Task ${existingTask ? "updated" : "added"} successfully!`)
    reset();
     navigate("/");
    
   
  }catch(err){
    console.log(err)
  }
}
 

  const watchRange = watch("fullfilment")


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 p-6">
      <div className="w-full max-w-4xl bg-white/30 backdrop-blur-lg rounded-3xl shadow-2xl sm:p-7 p-3">

        <h1 className="text-3xl font-semibold text-center text-white mb-8">
          <Link to="/">

            React To-Do List
          </Link>

        </h1>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          
          {/* {sub heading} */}
          <h2 className="text-lg font-medium mb-6">{ existingTask ? "Edit Task" : "Add a new to-do:" }</h2>
          
          {/* {loading} */}
          {isSubmitting && <div>Loading...</div>}

          {/* Form */}
          <form action=""
            onSubmit={handleSubmit(onSubmit)}>
              

            <div className="grid sm:grid-cols-2 gap-6 overflow-auto max-h-[70vh]">

              {/* Left Column */}
              <div className="space-y-4">

                {/* task name */}
                <div>
                  <label className="block text-sm mb-1">Name:</label>
                  <input
                    {...register("TaskName", { required: { value: true, message: "Task name is required" } })}
                    type="textarea"
                    placeholder="name for the task you're going to do"
                    className="add2_form_inputElements"
                  />
                  {errors.TaskName && <div className='errors'>{errors.TaskName.message}</div>}
                </div>

                {/* description */}
                <div>
                  <label className="block text-sm mb-1">Description:</label>
                  <textarea {...register("Description", { required: { value: true, message: "Description is required" } })}
                    placeholder="a short description of the task - can be omitted"

                    className="add2_form_inputElements"
                  />

                  {errors.Description && <div className='errors'>{errors.Description.message}</div>}
                </div>

                {/* category */}
                <div>
                  <label className="block text-sm mb-1">Category:</label>
                  <input
                    {...register("Category", { required: { value: true, message: "Category is required" } })}
                    type="text"
                    placeholder="e.g. household, school, work"
                    className="add2_form_inputElements"
                  />
                  {errors.Category && <div className='errors'>{errors.Category.message}</div>}

                </div>

                <div>
                  {/* date  */}

                  <label className="block text-sm mb-1">Date & Time:</label>

                  <input type="datetime-local"
                    {...register("Date", { required: { value: true, message: "Date is required" } })}
                    className="add2_form_inputElements"
                  />
                  {errors.Date && <div className='errors'>{errors.Date.message}</div>}

                </div>

                {/* <div>
                  // time 
                  <label className="block text-sm mb-1">Time:</label>

                  <input type="time"
                    {...register("Time", { required: { value: true, message: "Time is required" } })}
                    className="add2_form_inputElements"
                  />
                </div> */}

              </div>

              {/* Right Column */}
              <div className="space-y-6">

                <div>
                  {/* priority */}
                  <label className="block text-sm mb-1">Priority:</label>
                  <select {...register("priority",{ required: { value: true, message: "Priority is required" } })}
                    
                    className="add2_form_inputElements">
                    <option value="Easy" selected>Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  {errors.priority && <div className='errors'>{errors.priority.message}</div>}
                </div>

                <div>
                  {/* fulfillment */}
                  <label className="block text-sm mb-1">
                    Fulfillment: {watchRange}%
                  </label>

                  <input type="range"
                    
                    placeholder="fullfilment" {...register("fullfilment", { valueAsNumber: true })} 
                    className="w-full accent-blue-500"/>
                </div>

                <div className="flex flex-col flex-row gap-4 pt-8 justify-start">


                  {/* submit */}
                  <input disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 max-w-25 rounded-xl shadow-md transition" type="submit" value={existingTask ? "Update" : "Save"} />

                  {/* cancel */}
                  <Link to="/">
                    <button className="border border-gray-400 px-6 py-2 rounded-xl hover:bg-gray-100 max-w-25 transition">
                      Cancel
                    </button>
                  </Link>
                </div>

              </div>
            </div>
          </form>
        </div>


      </div>
    </div>
  );
}

export default add2