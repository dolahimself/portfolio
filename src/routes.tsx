import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { CanvasPage } from './pages/Canvas'
import { CaseStudyPage } from './pages/CaseStudy'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Music } from './pages/Music'
import { NotFound } from './pages/NotFound'
import { Work } from './pages/Work'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'work', element: <Work /> },
      { path: 'work/:slug', element: <CaseStudyPage /> },
      { path: 'canvas', element: <CanvasPage /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'music', element: <Music /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
