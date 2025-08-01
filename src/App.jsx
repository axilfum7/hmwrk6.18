import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import Post from './pages/post/Post'
import Layout from './pages/layout/Layout'
import UserDetail from './pages/home/UserDetail'
import Todo from './pages/todo/Todo'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route index={true} element={<Home />} />
          <Route path='/post' element={<Post />} />
          <Route path='/todo' element={<Todo />} />
          <Route path='/user/:id' element={<UserDetail />} />
        </Route>
      </Routes>
    </>
  )
}

export default App