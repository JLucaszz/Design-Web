const escudos = import.meta.glob('../assets/images/clubes/*.png', {
  eager: true,
  query: '?url',
  import: 'default'
})

export function carregarEscudo(nome) {
  const caminho = `../assets/images/clubes/${nome}`
  return escudos[caminho] || new URL('../assets/images/clubes/' + nome, import.meta.url).href
}
