import './App.css'
import { BrowserRouter as Routers , Routes , Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from '../src/pages/Login'
import Dashboard from './pages/dashboard/Dashboard'

function App() {


  return (
    <>
    <Routers>
      <Routes>
        <Route index element={<Login/>}/>
        <Route path='/' element={<Home/>} />     
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </Routers>  
    </>
  )
}

export default App
