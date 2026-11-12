import { products } from "./data/products"
import { pageMetadata } from "./i18n/metadata.js"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.jsx"
import "./index.css"

const metadata = pageMetadata(window.location.pathname, products)
document.documentElement.lang = metadata.locale
document.title = metadata.title
for (const [selector, content] of [
  ['meta[name="description"]', metadata.description],
  ['meta[property="og:title"]', metadata.title],
  ['meta[property="og:description"]', metadata.description],
]) document.querySelector(selector)?.setAttribute("content", content)

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
