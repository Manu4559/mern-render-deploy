import { useState } from 'react'
import './App.css'
const URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000/ping'

function App() {
  const [result, setResult] = useState('')

  return (
    <>
      <div>
        <h1>MERN Render</h1>
      </div>
      <button onClick={async () => {
        const res = await fetch(`${URL}/ping`)
        const data = await res.json()
        console.log(data)
        setResult(data)
      }}>
        users
      </button>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </>
  )
}

export default App
