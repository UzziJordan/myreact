import React from 'react'
import { useState } from "react"

const TaskForm = ({ addTask }) => {
    const [text, setText] = useState("")
    const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTask(text)
    setText("")
  }
  return (
    <div>
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input
                className="grow border rounded px-3 py-2"
                placeholder="Add new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className="bg-blue-600 text-white px-4 rounded">Add</button>
        </form>
    </div>
  )
}

export default TaskForm