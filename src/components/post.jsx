import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"



const Posts = () =>{
  const {id} =  useParams()  

  const [postDatas, setPostsDatas] = useState(null)

  useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then((res) => res.json())
    .then((result) =>{
        console.log(result)
        setPostsDatas(result)
    })
  },[])

  if(!postDatas){
    return(
        <>
        <h1>Loading...</h1>
        </>
    )
  }

    return(
        <section className="p-4">
        <h1 className="text-[30px]">Posts Details</h1> 
          <div className="border p-4">
            <h2 className="text-[32px]">{postDatas.userId}</h2>
            <h1 className="text-[24px]">{postDatas.title}</h1>
            <p>{postDatas.body}</p>
          </div>
        </section>
    )
}

export default Posts