export type Prod = {
  categoria: string;
  quantidade: number;
};

export function agrupadorEstoque(lista: Prod[]) {
  return lista.reduce(
    (acc, item) => {
      const { categoria, quantidade } = item;

      // Se a categoria já existe no objeto, soma; caso contrário, inicializa
      acc[categoria] = (acc[categoria] || 0) + quantidade;

      return acc;
    },
    {} as Record<string, number>
  );
}
