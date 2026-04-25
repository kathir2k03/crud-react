import { useNavigate } from "react-router-dom"
import Parent from "./Parent"
import { createContext, useEffect, useState } from "react"

export const b = createContext()

function Dashboard(){

  const navigate = useNavigate()

  const [posts, setPosts] = useState(null) 
  useEffect(() =>{
  setTimeout(() =>{
  fetch('https://jsonplaceholder.typicode.com/posts')
   .then((res) => res.json())
   .then((result) => setPosts(result))
   .catch((err) => setPosts("error"))
    }, 200)
  },[])

  function idPass(id){
  //  console.log(id)
   navigate(`/posts/${id}`)
  }

  if (posts == "error"){
    return(
      <>
        <h1 className="text-[32px]">Dashboard</h1>   
      <h1 className="text-[32px]">
        Error
      </h1>           
      </>

    )
  }

    return(
        <>
        <h1 className="text-[32px]">Dashboard</h1>
         {posts === null && "Loading..."}
        <div className="grid md:grid-cols-4 py-4 gap-4 sm:grid-cols-2 grid-cols-1">
        {posts && posts.map((data) =>(
          <div className="border cursor-pointer p-4" onClick={() =>idPass(data.id)} key={data.id}>
            {/* <h2 className="text-[32px]">{data.userId}</h2> */}
            <h1 className="text-[24px]">{data.title}</h1>
            <p>{data.body}</p>
          </div>
        ))}
        </div>

        </>
    )
}
export default Dashboard