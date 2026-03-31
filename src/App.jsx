import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './components/homePage'
import HomePage2 from './components/homePage2'
import AddToDo from './components/Add-to-do'
import Add2 from './components/add2'
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage2 />}
        />

        <Route
          // path="/homePage2"
          // element={<HomePage2 />}
        />
       <Route
        path="/add2"
        element={<Add2 />}
        /> 

        <Route
        path="/add2/:id"
        element={<Add2 />}
        />

        <Route
        // path="/addToDo"
        // element={<AddToDo />}
        />
      </Routes>
    </BrowserRouter>
  )
}

// function App() {
//   const [currentPage, setCurrentPage] = useState('addToDo')

//   return (
//     <>
//       {/* {currentPage === 'homePage' && <HomePage />} */}
//       {currentPage === 'homePage2' && <HomePage2 />}
//       {/* {currentPage === 'addToDo' && <AddToDo />} */}
//       {currentPage === 'add2' && <Add2 />}
//     </>
//   )
// }

export default AppRouter
