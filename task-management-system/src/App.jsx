import { Routes, Route } from "react-router-dom"
import Home from "./Home"
import Login from "./Login"
import Register from "./Register"

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Home />} />
    </Routes>
  )
}

export default App

