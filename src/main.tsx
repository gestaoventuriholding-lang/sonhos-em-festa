import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'

const raiz = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// no build a pagina ja vem pre-renderizada; no dev a raiz esta vazia
if (raiz.firstElementChild) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
