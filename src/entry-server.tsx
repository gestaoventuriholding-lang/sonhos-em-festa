import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export const renderizar = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
