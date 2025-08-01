import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'

const Home = () => {
    const { data, error, loading } = useFetch("/users")
    const navigate = useNavigate()

    return (
        <div className='container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-10 px-4'>
            {
                data?.map((user) => (
                    <div
                        onClick={() => navigate(`/user/${user.id}`)}
                        key={user.id}
                        className="cursor-pointer bg-white hover:shadow-md transition duration-200 rounded-xl p-5 border border-gray-200 flex flex-col items-center text-center"
                    >
                        <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 font-bold text-3xl mb-4">
                            {user.name[0]}
                        </div>

                        <div className="mb-2">
                            <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
                            <p className="text-sm text-gray-500">@{user.username}</p>
                        </div>

                        <div className="text-sm text-gray-600 space-y-1">
                            <p><span className='font-medium'>Email:</span> {user.email}</p>
                            <p><span className='font-medium'>Phone:</span> {user.phone}</p>
                            <p><span className='font-medium'>Website:</span> {user.website}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Home
