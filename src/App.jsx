import {BrowserRouter,Routes,Route, useNavigate} from "react-router-dom"
import Registration from "./pages/Register"
import Login from "./pages/Login"
import DashBoard from "./pages/Dashboard"
import { useContext } from "react"
import { authContext } from "./store/authContext"
import Home from "./pages/home"

function App() {
  const {isLoggedIn} = useContext(authContext)
  
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element = {<Registration/>}/>
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={isLoggedIn ? <DashBoard/> :  <Home/> }/>
      </Routes>
   </BrowserRouter>
  )
}

export default App
