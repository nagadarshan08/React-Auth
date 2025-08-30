import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Registration(){
    // const [fname,setFname] = useState("");
    // const [lname,setLname] = useState("");
    // const [email,setEmail] = useState("");
    // const [pass,setPass] = useState("");
    // const [cpass,setCpass] = useState("");
    const [user,setUser] = useState({
        fname:"",
        lname:"",
        email:"",
        pass:"",
        cpass:""
    })

    const navigate = useNavigate()

    function handleFormSubmit(e){
        e.preventDefault();
      let {fname,lname,email,pass,cpass} = user
        
        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        if(fname.trim()==""){
            alert("Please fill the first name");
            return
        }

        if(lname.trim()==""){
            alert("Please fill the Last name");
            return
        }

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

        if(cpass.trim()==""){
            alert("Please fill the Confirm password");
            return
        }

        if(pass.trim().length <6 || pass.trim().length > 12){
            alert("Password must br between 6 to 12 char")
            return
        }

        if(pass.trim() !== cpass.trim()){
            alert("Password not matching");
            return
        }

       let data = {
        name: fname.trim() + " " +lname.trim(),
        email:email.trim(),
        password:pass.trim()
       };

       let users = JSON.parse(localStorage.getItem("users")) || [];

       console.log(users);
       
       let existing_user = users.find((ele)=>ele.email == email.trim())

       console.log(existing_user);
       
       if(existing_user){
        alert("User is already registered")
       }else{
        users.push(data);
        localStorage.setItem("users",JSON.stringify(users));
        alert("Registration success");
        setUser({
        fname:"",
        lname:"",
        email:"",
        pass:"",
        cpass:""
    })
        navigate("/login")
       }

    }



    return (
        <>
        <h1>Register here</h1>
        <form onSubmit={handleFormSubmit}>
            <label htmlFor="fname">First Name</label> <br />
            <input 
            type="text"
             id="fname" 
             name="fname"
            //  value={fname}
            //  onChange={(e)=>setFname(e.target.value)}
             value={user.fname}
             onChange={(e)=>setUser({...user,fname:e.target.value})}
             /> <br /><br />

            <label htmlFor="lname">Last Name</label><br />
            <input type="text" id="lname" name="lname"  
            value={user.lname} 
            onChange={(e)=>setUser({...user,lname:e.target.value})}/> <br /><br />

            <label htmlFor="email">Email</label> <br />
            <input type="text" id="email" name="email" value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})}/> <br /><br />

            <label htmlFor="pass">Password</label> <br />
            <input type="password" id="pass" name="password" value={user.pass} onChange={(e)=>setUser({...user,pass:e.target.value})}/> <br /><br />

            <label htmlFor="cpass">Confirm Password</label> <br />
            <input type="password" id="cpass" name="cpass" value={user.cpass} onChange={(e)=>setUser({...user,cpass:e.target.value})}/> <br /><br />

            <input type="submit" />
            <input type="reset" />
        </form>

        <p>Already registered? <Link to="/login">Login here</Link></p>
        <Link to="/">Go to Home</Link>
        </>
    )

}


export default Registration;