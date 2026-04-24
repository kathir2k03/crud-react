import { Link } from "react-router-dom"
import Parent from "./Parent"
import { createContext } from "react"

export const b = createContext()

function Dashboard(props){
  const bf = 'kathir 2'
   const {form, userName} = props
   console.log(userName)
    return (
        <>
        <h1>Dashboard</h1>
            {form ? 
    <table>
        <tr>
        <th>Name</th>
        <th>Password</th>          
        </tr>
<tbody>
  {form.map((data, index)=> (
    <tr key={index}>
      <td>{data.name}</td>
      <td>{data.pass}</td>
    </tr>
  ))}
</tbody>
    </table>
    : "No Data Available"
      
    }
   <b.Provider value={bf}>
   <Link to='/asdf'>Er</Link>
   </b.Provider>
    

    {/* <Parent/> */}
        </>
    )
}
export default Dashboard