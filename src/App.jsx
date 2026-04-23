import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ErrorPage from './components/ErrorPage'

function App() {
const route = createBrowserRouter([
  {
    path : '/',    
    element :  <Login/>
  },
  {
    path : '/dashboard',
    element : <Dashboard/>
  },
  {
    path : '*',
    element : <ErrorPage/>
  }
])

  return (
<>
<RouterProvider router={route}/>
</>
  )
}

export default App
