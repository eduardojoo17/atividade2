export type User = {
  id: number;
  nome: string;
  email: string;
};

export function FiltroUsuarios(usuarios: User[]): string[] {
  const filtro = usuarios.map((u) => u.nome);
  return filtro; //eu poderia retornar direto
}
