import { useEffect, useState } from 'react'
import { buscarPokemon } from '../services/pokemonApi.js'

export function usePokemon(nomeInicial = 'pikachu') {
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => { buscar(nomeInicial) }, [nomeInicial])

  async function buscar(nome) {
    setCarregando(true); setErro('')
    try { setPokemon(await buscarPokemon(nome)) } catch (error) { setPokemon(null); setErro(error.message) } finally { setCarregando(false) }
  }

  return { pokemon, carregando, erro, buscar }
}
