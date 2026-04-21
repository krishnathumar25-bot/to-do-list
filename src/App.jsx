import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage2 from './components/homePage2'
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
        path="/add2"
        element={<Add2 />}
        /> 

        <Route
        path="/add2/:id"
        element={<Add2 />}
        />

        <Route
        path='/*'
        element='Page Not Found'
        />

      </Routes>
    </BrowserRouter>
  )
}



export default AppRouter
