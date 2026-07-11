import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ViewModels from './pages/ViewModels'

function App() {

  return (
    <>
      <Routes>
        <Route path='' element={<Dashboard/>}/>
        <Route path='view-models' element={<ViewModels/>}/>
      </Routes>

    </>
  )
}

export default App
