const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('./models/User')
const auth = require('./middleware/auth')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(
  "mongodb+srv://shreyaupadhyaysjcs_db_user:Shreya31@cluster0.txsa8tp.mongodb.net/taskmanager"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB ERROR:", err))

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  dueDate: String,
  priority: String,
  status: {
    type: String,
    default: "pending"
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true })

const TaskModel = mongoose.model("Task", TaskSchema)


// 🔐 ADD TASK (PROTECTED)
app.post('/add', auth, async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body

    const newTask = await TaskModel.create({
      title,
      description,
      dueDate,
      priority,
      userId: req.user.id
    })

    res.json(newTask)
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🔐 GET TASKS (USER-SPECIFIC)
app.get('/tasks', auth, async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = 5
  const skip = (page - 1) * limit

  const total = await TaskModel.countDocuments({ userId: req.user.id })
  const tasks = await TaskModel.find({ userId: req.user.id })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 })

  res.json({
    tasks,
    totalPages: Math.ceil(total / limit)
  })
})


// 🔐 GET SINGLE TASK
app.get('/task/:id', auth, async (req, res) => {
  try {
    const task = await TaskModel.findById(req.params.id)
    res.json(task)
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🔐 UPDATE TASK DETAILS
app.put('/task/:id', auth, async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body

    const updatedTask = await TaskModel.findByIdAndUpdate(
      req.params.id,
      { title, description, dueDate, priority },
      { new: true }
    )

    res.json(updatedTask)
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🔐 UPDATE TASK STATUS
app.put('/update/:id', auth, async (req, res) => {
  try {
    const { status } = req.body
    const task = await TaskModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    res.json(task)
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🔐 DELETE TASK
app.delete('/task/:id', auth, async (req, res) => {
  try {
    await TaskModel.findByIdAndDelete(req.params.id)
    res.json({ message: "Task deleted successfully" })
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🧾 REGISTER
app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await User.create({
      email,
      password: hashedPassword
    })

    res.json({ message: "User registered successfully" })
  } catch (err) {
    res.status(500).json(err)
  }
})


// 🔑 LOGIN (JWT SECRET FIXED)
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" })
    }

    const token = jwt.sign(
      { id: user._id },
      "secretkey",
      { expiresIn: "1d" }
    )

    res.json({ token, message: "Login successful" })
  } catch (err) {
    res.status(500).json(err)
  }
})

app.listen(3001, () => {
  console.log("Server is Running")
})
