import React from 'react'
import { useFetch } from '../../hooks/useFetch'

const Post = () => {
    const { data, error, loading } = useFetch("/posts")

    return (
        <div className='container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-10 px-4'>
            {
                data?.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white rounded-xl  p-5 border border-gray-100"
                    >
                        <h2 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">{post.title}</h2>
                        <p className="text-sm text-gray-600 line-clamp-4">{post.body}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default Post
