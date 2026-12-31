import { Route, Routes } from 'react-router-dom'

import Header from '../components/layout/Header'
import { Lightbox, paths } from '../components'
import Footer from '../components/Footer'

import Home from '../features/Home'
import Catalog from '../features/Catalog'
import Page from '../features/Pages'
import Maintenance from '../features/Maintenance/Maintenance'
import Downloads from '../features/Downloads/Downloads'
import About from '../features/About/About'

export default function App() {
  const pages = {
    contact: paths.contact,
    help: '/aide',
    privacy: '/confidentialite',
    terms: '/conditions',
    login: '/connexion'
  }

  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/catalogue" element={<Catalog key="all" />} />

          <Route
            path={paths.maintenance}
            element={<Maintenance />}
          />

          <Route
            path={paths.downloads}
            element={<Downloads />}
          />

          <Route path={paths.about} element={<About />} />

          <Route path="/produit/:slug" element={<Catalog />} />

          {['computers', 'phones', 'accessories'].map((c) => (
            <Route
              key={c}
              path={paths[c]}
              element={<Catalog key={c} category={c} />}
            />
          ))}

          {Object.entries(pages).map(([id, path]) => (
            <Route
              key={id}
              path={path}
              element={<Page id={id} />}
            />
          ))}

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <Lightbox />
    </>
  )
}