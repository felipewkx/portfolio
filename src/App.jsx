import { I18nProvider } from "@/lib/i18n"
import Portfolio from "@/pages/Portfolio"

function App() {
  return (
    <I18nProvider>
      <Portfolio />
    </I18nProvider>
  )
}

export default App
