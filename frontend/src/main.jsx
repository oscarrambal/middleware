import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import Recaptcha from './pages/Recaptcha.jsx'
import Cloudflare from './pages/Cloudflare.jsx'
import DocsViewer from './pages/DocsViewer.jsx'

const recaptchaRoot = document.getElementById('recaptcha-root')
if (recaptchaRoot) {
  createRoot(recaptchaRoot).render(
    <StrictMode>
      <Recaptcha />
    </StrictMode>,
  )
}
const cloudFlareRoot = document.getElementById('cloudflare-root')
if (cloudFlareRoot) {
  createRoot(cloudFlareRoot).render(
    <StrictMode>
      <Cloudflare />
    </StrictMode>,
  )
}
const docsViewerRoot = document.getElementById('docs-viewer-root')
if (docsViewerRoot) {
  createRoot(docsViewerRoot).render(
    <StrictMode>
      <DocsViewer />
    </StrictMode>,
  )
}
