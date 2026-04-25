import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ErrorPage from './components/ErrorPage'
import { createContext } from 'react'
import Posts from './components/post'

export const contextA = createContext()

function App() {
const a = 'kathir'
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
    path :'/posts/:id',
    element : <Posts/>
  },
  {
    path : '*',
    element : 
    <contextA.Provider value={a}>
     <ErrorPage/>
    </contextA.Provider>
    
  }
])

  return (
<>
<RouterProvider router={route}/>
</>
  )
}

export default App
