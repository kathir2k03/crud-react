import { useEffect, useState, createContext } from "react"
import Dashboard from "./Dashboard"
import { Link } from "react-router-dom"

export const UserContext = createContext()

function Login (){

   const[userName, setUserName] = useState("")
   const[password, setPassword] = useState("")
   const[rePassword, setRePassword] = useState("")
   const[match, setMatch] = useState("")
   const[notMatch, setNotMatch] = useState("")
   const[submitted, setSubmitted] = useState("")
   const[form, setForm] = useState([{
    name : "",
    pass : ""
   }])
   function userNameHandle(event){
     setUserName(event.target.value)
   }

   function passwordHandle(event){
     setPassword(event.target.value)
   }
   
   function rePasswordHandle(event){
     setRePassword(event.target.value)
     if(password.length > 1 && password !== event.target.value){
        // console.log("working")
       setNotMatch("Password Not Matching")
     }
     else{
        setNotMatch("")
        setMatch(event.target.value)
     }
   }  

  function formSubmit(event){
    // console.log("User Name :",userName,'\n',"Password :",match)
    if(!userName.length && !match){
    setNotMatch("Please fill form")
    }
     
        setForm((prev) =>[
           ...prev, {
           name :  userName,
           pass : password
        }])
    // console.log(form)
    setUserName("")
    setPassword("")
    setRePassword("")
    setMatch("")

    setSubmitted("Form Submitted successfully")
   } 



  function clear(){
    
    setUserName("")
    setPassword("")
    setRePassword("")
    setMatch("")
    console.log("User Name :",userName,'\n',"Password :",match)
    setForm([]) 
   }    

//    useEffect(() => {
//   if (submitted) {
//     const timer = setTimeout(() => {
//       setSubmitted("");
//     }, 3000);

//     return () => clearTimeout(timer); // cleanup
//   }
// }, [submitted]);

    return(
    <>
    <h1 className="text-center my-5">Login</h1>
    <div className="mb-3 row">
    <label for="staticEmail" className="col-sm-2 col-form-label">user Name</label>
    <div className="col-sm-10">
      <input type="text" className="form-control" onChange={userNameHandle} value={userName}/>
    </div>
  </div>
  <div className="mb-3 row">
    <label for="inputPassword" className="col-sm-2 col-form-label">Password</label>
    <div className="col-sm-10">
      <input type="password" className="form-control" onChange={passwordHandle} value={password}/>
    </div>
  </div>
  <div className="mb-3 row">
    <label for="inputPassword" className="col-sm-2 col-form-label">Re-type Password</label>
    <div className="col-sm-10">
      <input type="password" className="form-control" onChange={rePasswordHandle} value={rePassword}/>
    </div> 
  </div> 
  <p>{notMatch}</p>
    <div className="button-div">
    <button type="button" className="btn btn-secondary p-1 px-3 " onClick={clear}>Clear</button>         
   <button type="button" className="btn btn-primary  p-1 px-3 " onClick={formSubmit}>Submit</button>   
    </div> 
{/* {submitted && (
  <div className="submitted-div">
    <h1>{submitted}</h1>
  </div>
)} */}
<div>
<Link to='/dashboard'>Dashboard</Link>
</div>
{/* <div>
<a href="/dashboard">using a Dashboard</a>
</div> */}
{/* 
<UserContext.Provider value={form}>
<Dashboard />
</UserContext.Provider> */}


        </>
    )
}
export default Login 