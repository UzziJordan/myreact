import React from 'react'
import TaskCard from "./TaskCard"

const TaskList = ({ tasks, toggleTask }) => {
  return (
    <div>
      {tasks.length === 0 && <p>No tasks found.</p>}
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} toggleTask={toggleTask} />
      ))}
    </div>  )
}

export default TaskList