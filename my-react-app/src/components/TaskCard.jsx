import React from 'react'


const TaskCard = ({ task, toggleTask }) => {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded shadow mb-2">
      <p className={task.completed ? "line-through text-gray-400" : ""}>
        {task.text}
      </p>
      <button
        onClick={() => toggleTask(task.id)}
        className="text-sm bg-green-500 text-white px-3 py-1 rounded"
      >
        {task.completed ? "Undo" : "Done"}
      </button>
    </div>  )
}

export default TaskCard