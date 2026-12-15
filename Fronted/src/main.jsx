import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TransactionProvider from './components/TransactionProvider.jsx'
import ThemeProvider from './components/ThemeProvider.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>

    <TransactionProvider>
      <App />
    </TransactionProvider>
    </ThemeProvider>
  </StrictMode>
)
