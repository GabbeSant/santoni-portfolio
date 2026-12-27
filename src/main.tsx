import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app/App'
import './styles/base.css'
import './styles/cover.css'
import './styles/content.css'
import './styles/pages.css'

const root = document.getElementById('root')!
const tree = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
const path = location.pathname.replace(/\/$/, '') || '/'
if (root.dataset.page === path && document.documentElement.lang === 'pt-BR') {
  hydrateRoot(root, tree)
} else {
  createRoot(root).render(tree)
}
