import React from 'react'
import { Link } from 'react-router-dom'
const homePage = () => {
  return (
    <div>
      {/* // background */}
      <div className="background gradientA">

        {/* // main card */}
        <div className='card'>
          {/* //heading */}
          <div className='mb-8 text-center'>
            <h1 className='text-2xl font-bold text-white  '>
              <Link to="/homePage2">
              To-Do List
              </Link>
              </h1>
          </div>
          {/* // elements form*/}
          <div className='gap-4 flex flex-col items-center justify-center overflow-clip'>
            {/* //upper */}
            <div className='inline-flex gap-3 w-full justify-between items-center'>
              {/* //upper left */}
              <div className='hover:scale-105 transition-transform duration-300 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 rounded-lg p-3 '>
                <button className='bg-white/75 rounded-lg min-h-9 min-w-50 text-center border-none text-gray-700 font-medium px-6 py-3 '><Link to="/addToDo" className="text-black font-bold text-xl">add to do</Link>

                </button>
              </div>
              {/* //upper right */}
              <div className=' flex  gap-4 '>
                <button className='smlBtn'>
                  All
                </button>
                <button className='smlBtn'>
                  To-Do
                </button>
                <button className='smlBtn'>
                  Completed
                </button>
              </div>
            </div>
            {/* //lower */}
            <div className='w-full min-h-90 bg-white/75 rounded-lg p-4 overflow-x-auto'>
              <table className='w-full text-left'>
                <thead>
                  <tr className='text-gray-700 font-medium border-b '>
                    <th className='py-3'>Task</th>
                    <th className='py-3'>Description</th>
                    <th className='py-3'>Category</th>
                    <th className='py-3'>When</th>
                    <th className='py-3'>Priority</th>
                    <th className='py-3'>Fulfillment</th>
                  </tr>
                </thead>
              </table>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default homePage
