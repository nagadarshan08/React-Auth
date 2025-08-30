import { createContext, useEffect, useState } from "react";


let authContext = createContext();

function AuthContextProvider(props){
    let [isLoggedIn,setIsLoggedIn] = useState(false);

    // once the user is logged and reloded the webpage we need to run the useEffect to confirm whether the user logged in or not using local storage data
    useEffect(()=>{
        let data = localStorage.getItem("loggedIn") || "false";
        if(data=="false"){
            setIsLoggedIn(false)
        }else{
            setIsLoggedIn(true)
        }
    },[isLoggedIn])

    return (
        <authContext.Provider value={{isLoggedIn,setIsLoggedIn}}>
            {props.children}
        </authContext.Provider>
    )


};

export {authContext,AuthContextProvider}