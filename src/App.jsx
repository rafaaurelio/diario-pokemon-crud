import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PokemonsPage from './pages/PokemonsPage';
import PokemonFormPage from './pages/PokemonFormPage';

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<PokemonsPage />} />
        <Route path="/pokemon/novo" element={<PokemonFormPage />} />
        <Route path="/pokemon/editar/:id" element={<PokemonFormPage />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
