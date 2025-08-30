import { useContext } from "react";
import { Link,useNavigate } from "react-router-dom";
import { authContext } from "../store/authContext";

function NavBar(){
    const navigate = useNavigate();
    const {isLoggedIn,setIsLoggedIn} = useContext(authContext);

    function handleLogout(){
        setIsLoggedIn(false);
        localStorage.removeItem("loggedIn");
        navigate("/")
    }
    return(
        <nav style={{display:"flex",height:"100px",backgroundColor:"bisque",justifyContent:"space-evenly",alignItems:"center"}}>

            <Link to="/">Home</Link>
            {
            isLoggedIn ? <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout}>Logout</button>
            </> :<>
            <Link to="/register">Register here</Link>
            <Link to="/login">Login here</Link>
                </>
            }

          
        </nav>
    )
};

export default NavBar;