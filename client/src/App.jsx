import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom';

const HomePage = lazy(() => import("./components/pages/HomePage"));

const App = () => {
  return (
    <>
      <Suspense fallback={<p>loading...</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
