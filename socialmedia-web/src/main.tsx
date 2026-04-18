import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx' // Đảm bảo import đúng App từ file App.tsx
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)