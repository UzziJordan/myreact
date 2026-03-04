import React from 'react';
import { useState } from "react"

const Completed = () => {
    const [tasks] = useState([])
    
  return (
    <div className="max-w-xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-4">Completed Tasks</h2>
      <p className="text-gray-500">Completed tasks will appear here.</p>
    </div>
  )
}

export default Completed