import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/lora/wght.css'
import '@fontsource-variable/lora/wght-italic.css'
import '@fontsource-variable/nunito-sans/wght.css'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/source-sans-3/wght.css'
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
