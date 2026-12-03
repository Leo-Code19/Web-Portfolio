import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './lib/morning-shades.js' // registers the <morning-shades> portrait element
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
