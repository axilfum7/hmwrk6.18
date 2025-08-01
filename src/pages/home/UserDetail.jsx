import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'

const UserDetail = () => {
    const { id } = useParams()
    const { data, error, loading } = useFetch(`/users/${id}`)
    const navigate = useNavigate()

    return (
        <div className="container mx-auto mt-16 p-6 shadow-md rounded-xl bg-white max-w-3xl">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-32 h-32 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 font-bold text-5xl shadow-inner">
                    {data?.name[0]}
                </div>
                <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-semibold text-gray-800">{data?.name}</h2>
                    <p className="text-sm text-gray-500">@{data?.username}</p>
                    <p className="text-sm text-blue-500">{data?.email}</p>
                </div>
            </div>

            <div className="mt-6 text-gray-700 space-y-2 text-sm">
                <p><span className="font-medium">Phone:</span> {data?.phone}</p>
                <p><span className="font-medium">Website:</span> {data?.website}</p>
                <p><span className="font-medium">Company:</span> {data?.company?.name}</p>
                <p><span className="font-medium">Catchphrase:</span> {data?.company?.catchPhrase}</p>
                <p><span className="font-medium">Address:</span> {data?.address?.suite}, {data?.address?.street}, {data?.address?.city} ({data?.address?.zipcode})</p>
            </div>

            <div className="mt-8 text-center sm:text-left">
                <button
                    onClick={() => navigate(-1)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition duration-200"
                >
                    ← Go Back
                </button>
            </div>
        </div>
    )
}

export default UserDetail
