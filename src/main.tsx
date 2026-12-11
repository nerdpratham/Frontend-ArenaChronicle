import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './styles/landing.css'
import './styles/immersive.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const isLogin = /^\/login(?:\/|\.html)?$/.test(window.location.pathname)
const app = (
  <StrictMode>
    <App isLogin={isLogin} />
  </StrictMode>
)

if (isLogin) document.title = 'Sign in | Arena Chronicle'

if (!isLogin && root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
