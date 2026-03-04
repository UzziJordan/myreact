import React from 'react'

const FilterTabs = ({ filter, setFilter }) => {
    const tabs = ["all", "active", "completed"]
  return (
    <div className="flex gap-2 mb-4">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setFilter(tab)}
          className={`px-4 py-1 rounded ${
            filter === tab ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}>
          {tab}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs