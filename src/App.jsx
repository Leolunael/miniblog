import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import{ api } from './api/config'
import {PostsPage} from './pages/PostsPage';
import {PostDetailPage} from './pages/PostDetailPage';
import {CreatePostPage} from './pages/CreatePostPage';


const App = () => {



  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<PostsPage />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          <Route path="/create" element={<CreatePostPage />} />
        </Route>
      </Routes>
    </>
  )  

}

export default App
