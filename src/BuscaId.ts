export function buscarPorID<T extends { id: number }>(
  itens: T[],
  id: number
): T | undefined {
  return itens.find((item) => item.id === id);
}
