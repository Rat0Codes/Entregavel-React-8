import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [tema, setTema] = useState(() => localStorage.getItem('pokedex-tema') || 'light')
  const [favoritos, setFavoritos] = useState(() => JSON.parse(localStorage.getItem('pokedex-favoritos') || '[]'))

  useEffect(() => { document.documentElement.classList.toggle('dark', tema === 'dark'); localStorage.setItem('pokedex-tema', tema) }, [tema])
  useEffect(() => { localStorage.setItem('pokedex-favoritos', JSON.stringify(favoritos)) }, [favoritos])

  function alternarTema() { setTema(tema === 'light' ? 'dark' : 'light') }
  function alternarFavorito(pokemon) { setFavoritos((lista) => lista.some((item) => item.id === pokemon.id) ? lista.filter((item) => item.id !== pokemon.id) : [...lista, pokemon]) }

  return <AppContext.Provider value={{ tema, alternarTema, favoritos, alternarFavorito }}>{children}</AppContext.Provider>
}

export function useApp() { return useContext(AppContext) }
