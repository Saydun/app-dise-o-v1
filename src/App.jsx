import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell.jsx'
import Home from './routes/Home.jsx'
import ModulePage from './routes/ModulePage.jsx'
import ToolPage from './routes/ToolPage.jsx'
import SimplePage from './routes/SimplePage.jsx'
import LibraryPage from './routes/LibraryPage.jsx'
import NotFound from './routes/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/m/:moduleId" element={<ModulePage />} />
        <Route path="/m/:moduleId/:toolId" element={<ToolPage />} />
        <Route path="/biblioteca" element={<LibraryPage />} />
        <Route
          path="/proyectos"
          element={
            <SimplePage
              kind="proyectos"
              title="Proyectos"
              lead="Agrupa assets por cliente o campaña. Cada proyecto reúne sus paletas, tokens y referencias."
            />
          }
        />
        <Route
          path="/ajustes"
          element={
            <SimplePage
              kind="ajustes"
              title="Ajustes"
              lead="DPI por defecto, base rem, unidades preferidas e idioma. Tus preferencias, persistentes y locales."
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
