const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function buscarPokemon(nome) {
  const resposta = await fetch(`${API_URL}/${nome.toLowerCase().trim()}`)
  if (!resposta.ok) throw new Error('Pokémon não encontrado. Tente outro nome.')
  return resposta.json()
}

export async function listarPokemons() {
  const resposta = await fetch(`${API_URL}?limit=12`)
  if (!resposta.ok) throw new Error('Não foi possível carregar a lista.')
  const lista = await resposta.json()
  return Promise.all(lista.results.slice(0, 6).map((item) => buscarPokemon(item.name)))
}
