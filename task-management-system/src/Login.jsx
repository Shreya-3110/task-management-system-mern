import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = () => {
    axios.post("http://localhost:3001/login", {
      email,
      password
    })
    .then(res => {
      localStorage.setItem("token", res.data.token)
      alert("Login successful")
      navigate("/")
    })
    .catch(() => {
      alert("Invalid credentials")
    })
  }

  return (
    <div>
      <h2>Login</h2>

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

      <button onClick={handleLogin}>Login</button>

      <p style={{ marginTop: "10px" }}>
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  )
}

export default Login

