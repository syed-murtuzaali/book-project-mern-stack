import React from 'react'
import Navbar from './components/Navbar';
import { Toaster } from 'react-hot-toast';
import Router from './routes/Router';
const App = () => {
  return (
    <div className='w-full min-h-screen bg-gray-50'>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'white',
            color: '#1f2937',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Navbar />
      <Router />
    </div>
  )
}

export default App