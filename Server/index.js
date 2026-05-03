const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const TodoModel = require('./Models/Todo')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err))

app.get('/get', (req, res) => {
  TodoModel.find()
    .then(todos => res.json(todos))
    .catch(err => res.json(err))
})

app.post('/add', (req, res) => {
  const { task } = req.body;
    TodoModel.create({ task: task })
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.put('/update/:id', (req, res) => {
  const { id } = req.params
  TodoModel.findById(id)
    .then(todo => {
      if (!todo) {
        return res.status(404).json({ message: 'Todo not found' })
      }

      return TodoModel.findByIdAndUpdate(id, { done: !todo.done }, { new: true })
        .then(result => res.json(result))
    })
    .catch(err => res.json(err))
})

app.delete('/delete/:id', (req, res) => {
  const { id } = req.params
  TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.listen(3001, () => {
  console.log('Server is running on port 3001')
})