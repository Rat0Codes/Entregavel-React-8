import { NavLink } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'

function Header() {
  const { tema, alternarTema, favoritos } = useApp()
  const linkClass = ({ isActive }) => `rounded-full px-3 py-2 text-sm font-bold ${isActive ? 'bg-lime text-ink' : 'text-slate-500 hover:text-violet dark:text-slate-400'}`
  return <header className="border-b border-slate-200 bg-paper/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8"><NavLink to="/" className="flex items-center gap-3 font-black"><span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-xl text-lime dark:bg-lime dark:text-ink">P</span> Pokédex Studio</NavLink><nav className="flex items-center gap-1"><NavLink to="/" end className={linkClass}>Início</NavLink><NavLink to="/explorador" className={linkClass}>Explorador</NavLink><NavLink to="/favoritos" className={linkClass}>Favoritos <span className="ml-1">{favoritos.length}</span></NavLink></nav><button onClick={alternarTema} className="rounded-full border border-slate-200 px-3 py-2 dark:border-slate-700">{tema === 'light' ? '☾' : '☀'}</button></div></header>
}
export default Header
