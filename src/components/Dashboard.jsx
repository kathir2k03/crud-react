
function Dashboard(props){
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
        </>
    )
}
export default Dashboard