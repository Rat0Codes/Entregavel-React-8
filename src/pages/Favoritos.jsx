import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'
import CardPokemon from '../components/CardPokemon.jsx'
import { useApp } from '../contexts/AppContext.jsx'

function Favoritos() { const { favoritos } = useApp(); return <section><p className="text-sm font-black uppercase tracking-[0.2em] text-violet">Sua coleção</p><h1 className="mt-3 text-4xl font-black sm:text-5xl">Favoritos</h1>{favoritos.length === 0 ? <Card className="mt-10 max-w-xl"><p className="text-4xl">♡</p><h2 className="mt-4 text-2xl font-black">Sua coleção está vazia</h2><p className="mt-2 text-slate-500 dark:text-slate-400">Explore a Pokédex e salve os Pokémon que você mais gostar.</p><Link to="/explorador" className="mt-6 inline-block font-bold text-violet">Ir para o explorador →</Link></Card> : <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{favoritos.map((pokemon) => <CardPokemon key={pokemon.id} pokemon={pokemon} />)}</div>}</section> }
export default Favoritos
