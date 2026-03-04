import React from 'react';
import { useState } from "react"
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"
import FilterTabs from "../components/FilterTabs"

const Tasks = () => {
    const [tasks, setTasks] = useState([])
    const [filter, setFilter] = useState("all")

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })
  return (
    <div className="max-w-xl mx-auto py-8">
      <TaskForm addTask={addTask} />
      <FilterTabs filter={filter} setFilter={setFilter} />
      <TaskList tasks={filteredTasks} toggleTask={toggleTask} />
    </div>
  )
}

export default Tasks