import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [priority, setPriority] = useState("Low")

  // Fetch existing task
  useEffect(() => {
    fetch(`http://localhost:3001/task/${id}`)
      .then(res => res.json())
      .then(task => {
        setTitle(task.title)
        setDescription(task.description)
        setDueDate(task.dueDate)
        setPriority(task.priority)
      })
  }, [id])

  // Update task
  const handleUpdate = () => {
    fetch(`http://localhost:3001/task/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        dueDate,
        priority
      })
    }).then(() => navigate("/"))
  }

  return (
    <div>
      <h2>Edit Task</h2>

      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
      />
      <br /><br />

      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
      />
      <br /><br />

      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
      />
      <br /><br />

      <select
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <br /><br />

      <button onClick={handleUpdate}>Update Task</button>
    </div>
  )
}

export default EditTask

