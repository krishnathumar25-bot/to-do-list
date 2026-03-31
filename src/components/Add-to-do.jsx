import React from 'react'
import { Link } from 'react-router-dom'


const AddToDo = () => {
    return (
        <>
            <div className='background gradientA'>
                <div className='card justify-center'>
                    <div className='mb-8 text-center'>
                        <h1 className='text-2xl font-bold text-white  '>
                            <Link to="/add2">
                            To-Do List
                            </Link>
                            </h1>
                    </div>
                    <div className='bg-white w-full min-h-100 rounded-md flex-wrap'>
                        <h2 className='text-start text-2xl px-5 py-2 font-bold'>Add New To-Do:</h2>
                        <div className=' '>

                        <form action=""
                        className='flex flex-col gap-4'>

                            <div>
                            <label className='inputHeading'>Name:</label>
                            <input 
                            type="text"
                            placeholder='task name'
                            className='input'
                            />
                            </div>

                            <div>
                            <label className='inputHeading'>Description:</label>
                            <textarea 
                            placeholder='a short description of the task - can be omitted'
                            rows="3"
                            className='input w-full'
                            />
                            </div>
                
                            
                        </form>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default AddToDo
