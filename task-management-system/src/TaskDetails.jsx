import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function TaskDetails() {
  const { id } = useParams()
  const [task, setTask] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:3001/task/${id}`)
      .then(res => res.json())
      .then(data => setTask(data))
  }, [id])

  if (!task) return <h2>Loading...</h2>

  return (
    <div>
      <h2>{task.title}</h2>
      <p><b>Description:</b> {task.description || "N/A"}</p>
      <p><b>Due Date:</b> {task.dueDate || "N/A"}</p>
      <p><b>Status:</b> {task.status}</p>
      <p><b>Priority:</b> {task.priority}</p>

      <Link to="/">⬅ Back to Home</Link>
    </div>
  )
}

export default TaskDetails
