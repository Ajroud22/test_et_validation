import { StrictMode, lazy, Suspense } from "react"

import { QueryClientProvider } from "@tanstack/react-query"
import { createRoot } from "react-dom/client"
import { HelmetProvider } from "react-helmet-async"
import { I18nextProvider } from "react-i18next"
import { BrowserRouter } from "react-router-dom"

import App from "./App.tsx"
import { queryClient } from "./lib/react-query.ts"
import i18nInstance from "./locales/i18n.ts"

import "./index.css"

const ReactQueryDevtools = lazy(() =>
  import("@tanstack/react-query-devtools").then((module) => ({
    default: module.ReactQueryDevtools,
  }))
)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nextProvider i18n={i18nInstance}>
      <HelmetProvider>
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <App />
            {import.meta.env.DEV && (
              <Suspense fallback={null}>
                <ReactQueryDevtools initialIsOpen={false} />
              </Suspense>
            )}
          </QueryClientProvider>
        </BrowserRouter>
      </HelmetProvider>
    </I18nextProvider>
  </StrictMode>
)
