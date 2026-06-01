import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home';
import AddBook from '../pages/AddBook';
import UpdateBook from '../pages/UpdateBook';
import BookDetail from '../pages/BookDetail';
const Router = () => {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add-book' element={<AddBook />} />
        <Route path='/update-book/:id' element={<UpdateBook />} />
        <Route path='/book/:id' element={<BookDetail />} />
    </Routes>
  )
}

export default Router