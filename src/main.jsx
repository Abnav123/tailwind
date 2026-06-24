import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Card from './components/card.jsx'

let obj = {
  age: 12
}

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Card href="https://google.com" title="My First Card" date="2025-04-01" description="This is the description for my first card." obj={obj} />
    <Card href="https://goth.com" title="My Second Card" date="2025-04-02" description="This is the description for my second card." obj={obj} />
  </>,
)
