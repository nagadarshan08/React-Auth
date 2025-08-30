import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authContext } from "../store/authContext";

function Login(){
    const [email,setEmail] = useState("");
    const [pass,setPass] = useState("");
    const {isLoggedIn,setIsLoggedIn} = useContext(authContext)

    const navigate = useNavigate()
    function handleLogin(e){
         e.preventDefault();
        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

         if(email.trim()==""){
            alert("Please fill the Email");
            return
        }

        if(!emailRegex.test(email.trim())){
            alert("Email is not valid");
            return
        }

        if(pass.trim()==""){
            alert("Please fill the Password");
            return
        }

            let users = JSON.parse(localStorage.getItem("users")) || [];

             let existing_user = users.find((ele)=>ele.email == email)

       console.log(existing_user);

       if(existing_user){
        if(existing_user.password !== pass){
            alert("Invalid Credentials")
        }else{
            alert("Login success");
            setIsLoggedIn(true);
            // here storing the loggedin data in local or session storage is important beacuse state varibale will be false once the user reloaded the page
            localStorage.setItem("loggedIn",true)
            navigate("/dashboard")
        }
       }else{
        alert("User is not registered")
       }
    }

    return (
        <>
        <h1>Login here</h1>
        <form onSubmit={handleLogin}>
            <label htmlFor="email">Email</label> <br />
            <input type="text" id="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)}/> <br /><br />

            <label htmlFor="pass">Password</label> <br />
            <input type="password" id="pass" name="password" value={pass} onChange={(e)=>setPass(e.target.value)}/> <br /><br />

            <input type="submit" />
            <input type="reset" />
        </form>

        <p>Not registered? <Link to="/register">Register here</Link></p>
        <Link to="/">Go to Home</Link>
        </>
    )



}


export default Login;