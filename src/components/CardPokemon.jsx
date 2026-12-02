import { useApp } from '../contexts/AppContext.jsx'

function CardPokemon({ pokemon }) {
  const { favoritos, alternarFavorito } = useApp()
  const favorito = favoritos.some((item) => item.id === pokemon.id)
  return <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"><div className="relative grid aspect-square place-items-center bg-lime/70"><span className="absolute left-4 top-4 text-xs font-bold text-slate-700">#{String(pokemon.id).padStart(3, '0')}</span><button onClick={() => alternarFavorito(pokemon)} aria-label="Alternar favorito" className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-2 text-lg shadow-sm">{favorito ? '♥' : '♡'}</button><img src={pokemon.sprites.other['official-artwork'].front_default} alt={pokemon.name} className="h-48 w-48 object-contain drop-shadow-xl transition group-hover:scale-110" /></div><div className="p-5"><h3 className="text-xl font-black capitalize">{pokemon.name}</h3><p className="mt-1 text-sm capitalize text-slate-500 dark:text-slate-400">{pokemon.types.map((item) => item.type.name).join(' · ')}</p><div className="mt-5 flex gap-2 text-xs font-bold text-slate-500"><span className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">{pokemon.height / 10}m</span><span className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">{pokemon.weight / 10}kg</span></div></div></article>
}

export default CardPokemon
