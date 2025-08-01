import React from 'react'
import { useFetch } from '../../hooks/useFetch'

const Todo = () => {
    const { data, error, loading } = useFetch("/todos")

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4">
            <div className="container mx-auto">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Todo List</h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {data?.map((todo) => (
                        <div
                            key={todo.id}
                            className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-gray-500"># {todo.id}</span>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium
                                    ${todo.completed 
                                        ? 'bg-green-100 text-green-600' 
                                        : 'bg-yellow-100 text-yellow-600'
                                    }`}>
                                    {todo.completed ? 'Ha' : 'Yoq'}
                                </span>
                            </div>
                            <p className="text-gray-800 text-sm font-medium">{todo.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Todo
