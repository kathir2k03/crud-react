import { useContext } from "react"
import {contextA} from '../App'
import {b} from './Dashboard'

const ErrorPage = () => {
    const a = useContext(contextA)
    const bf = useContext(b)
    console.log(bf)
    return(
        <>
        <h1>404 Found</h1>
        <h1>{a}</h1>
        <h1>{bf}</h1>
        </>
    )
}

export default ErrorPage