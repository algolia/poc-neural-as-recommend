import './App.css'
import { InstantSearch } from 'react-instantsearch-hooks-web'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { indexName, searchClient } from './config/algolia'
import SearchPage from './pages/SearchPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <SearchPage />,
  },
])

function App() {
  return (
    <div className="app-shell">
      <InstantSearch searchClient={searchClient} indexName={indexName}>
        <RouterProvider router={router} />
      </InstantSearch>
    </div>
  )
}

export default App
