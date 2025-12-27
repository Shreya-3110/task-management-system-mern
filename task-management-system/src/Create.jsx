import { useState } from 'react'
import axios from 'axios'

function Create({ refresh }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [priority, setPriority] = useState("Low")

  const handleAdd = () => {
    const token = localStorage.getItem("token")

    if (!token) {
      alert("Please login first")
      return
    }

    axios.post(
      "http://localhost:3001/add",
      {
        title,
        description,
        dueDate,
        priority
      },
      {
        headers: {
          Authorization: token
        }
      }
    )
    .then(() => {
      setTitle("")
      setDescription("")
      setDueDate("")
      setPriority("Low")
      refresh()
    })
    .catch(err => {
      console.error(err)
      alert("Error adding task")
    })
  }

  return (
    <div>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
      />

      <select
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button onClick={handleAdd}>Add Task</button>
    </div>
  )
}

export default Create

