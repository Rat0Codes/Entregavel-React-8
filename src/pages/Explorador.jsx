import { useState } from 'react'
import Button from '../components/Button.jsx'
import CardPokemon from '../components/CardPokemon.jsx'
import { usePokemon } from '../hooks/usePokemon.js'

function Explorador() {
  const [busca, setBusca] = useState('pikachu')
  const { pokemon, carregando, erro, buscar } = usePokemon()
  function pesquisar(event) { event.preventDefault(); if (busca.trim()) buscar(busca) }
  return <section><div className="max-w-2xl"><p className="text-sm font-black uppercase tracking-[0.2em] text-violet">Explorador</p><h1 className="mt-3 text-4xl font-black sm:text-5xl">Encontre seu Pokémon</h1><p className="mt-4 text-slate-500 dark:text-slate-400">Pesquise por nome e adicione os seus preferidos à coleção.</p></div><form onSubmit={pesquisar} className="mt-8 flex max-w-2xl gap-3"><input value={busca} onChange={(event) => setBusca(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-violet dark:border-slate-700 dark:bg-slate-900" placeholder="Ex: charizard" /><Button type="submit">Buscar</Button></form>{carregando && <p className="mt-10 text-center font-bold text-violet">Carregando dados da PokeAPI...</p>}{erro && <p className="mt-10 rounded-2xl bg-red-100 p-5 font-semibold text-red-700 dark:bg-red-950 dark:text-red-200">{erro}</p>}{pokemon && !carregando && <div className="mt-10 max-w-sm"><CardPokemon pokemon={pokemon} /></div>}</section>
}
export default Explorador
