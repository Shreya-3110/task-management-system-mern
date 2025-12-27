import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Create from "./Create"

function Home() {
  const [todos, setTodos] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const token = localStorage.getItem("token")

  // 🔒 Protect page
  useEffect(() => {
    if (!token) {
      alert("Please login first")
      window.location.href = "/login"
    } else {
      fetchTasks()
    }
  }, [page])

  // 📥 Fetch tasks
  const fetchTasks = () => {
    fetch(`http://localhost:3001/tasks?page=${page}`, {
      headers: {
        Authorization: token
      }
    })
      .then(res => res.json())
      .then(data => {
        setTodos(data.tasks || [])
        setTotalPages(data.totalPages || 1)
      })
      .catch(err => console.log(err))
  }

  // 🔄 Toggle status
  const toggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === "pending" ? "completed" : "pending"

    fetch(`http://localhost:3001/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ status: newStatus })
    }).then(() => fetchTasks())
  }

  // 🗑 Delete task
  const deleteTask = (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return

    fetch(`http://localhost:3001/task/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: token
      }
    }).then(() => fetchTasks())
  }

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token")
    window.location.href = "/login"
  }

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={logout} style={{ float: "right" }}>
        Logout
      </button>

      <h2>Task Manager</h2>

      <Create refresh={fetchTasks} />

      <h3>All Tasks</h3>

      {todos.length === 0 ? (
        <h3>No Tasks Found</h3>
      ) : (
        todos.map(todo => (
          <div
            key={todo._id}
            style={{
              border: "1px solid black",
              margin: "10px 0",
              padding: "10px",
              backgroundColor:
                todo.status === "completed"
                  ? "#d4edda"        // completed
                  : todo.priority === "High"
                  ? "#f8d7da"        // high
                  : todo.priority === "Medium"
                  ? "#fff3cd"        // medium
                  : "#d1ecf1"        // low
            }}
          >
            <h4>
              <Link to={`/task/${todo._id}`}>{todo.title}</Link>
            </h4>

            <p><b>Due:</b> {todo.dueDate || "N/A"}</p>
            <p><b>Status:</b> {todo.status}</p>
            <p><b>Priority:</b> {todo.priority}</p>

            <button onClick={() => toggleStatus(todo._id, todo.status)}>
              {todo.status === "pending" ? "Mark Completed" : "Mark Pending"}
            </button>

            <br /><br />

            <Link to={`/edit/${todo._id}`}>
              <button>Edit</button>
            </Link>

            <button onClick={() => deleteTask(todo._id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </div>
        ))
      )}

      {/* Pagination */}
      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}

export default Home






