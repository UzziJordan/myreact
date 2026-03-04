import React from 'react';
import { Link } from "react-router-dom"

const Home = () => {
  return (
    <section className="max-w-4xl mx-auto text-center py-16">
      <h2 className="text-3xl font-bold mb-4">Manage Your Tasks Easily</h2>
      <p className="text-gray-600">
        A simple and responsive to-do list application built with React & Tailwind.
      </p>
      <Link
        to="/tasks"
        className="inline-block bg-blue-600 text-white px-6 py-3 mt-10 rounded-lg text-lg hover:bg-blue-700 transition"
      >
        Go to Tasks
      </Link>
    </section>

  )
}

export default Home