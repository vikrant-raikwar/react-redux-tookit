import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { ListMain } from '../components/List'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <ListMain />
      </section>
    </>
  )
}

export default App
