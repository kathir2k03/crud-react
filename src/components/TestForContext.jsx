import { useContext } from "react"
import {UserContext} from './Login'

const TestForContext = () =>{
    const data = useContext(UserContext)
    // console.log("datadd",data)
    return(
        <>
        <h2>From Test For Context</h2>
                    {data.map((item, index) => (
                <div key={index}>
                    <h1>{item.name}</h1>
                    <h1>{item.pass}</h1>
                </div>
            ))}

        </>
    )
}

export default TestForContext