import './App.css'
import { useState } from 'react'
import reactLogo from './assets/react.svg'  
import Card from './components/Card/Card'

function App() {
  const jobs = ["Forritari", "Bakari", "Þjónn"]
  const hobbies = ["baka", "forrita"]

  return (
    <>
      <div>
        <h1>NTV verkefni 1 - Resume</h1>
        <img src={reactLogo} alt="React logo"></img>
        <img src="https://vite.dev/logo.svg" alt="vite logo"></img>
        <div>
          <Card title="reynsla" details={jobs}/>
          <Card title="áhugamál" details={hobbies}/>
        </div>
        
      </div>
      
    </>
  )
}

export default App
