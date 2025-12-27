import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleRegister = () => {
    axios.post("http://localhost:3001/register", {
      email,
      password
    })
    .then(() => {
      alert("Registration successful. Please login.")
      navigate("/login")
    })
    .catch(err => {
      alert(err.response?.data?.message || "Registration failed")
    })
  }

  return (
    <div>
      <h2>Register</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  )
}

export default Register
