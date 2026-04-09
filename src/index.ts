import { type User, FiltroUsuarios } from "./FiltroUsuarios.js";
import { calculoDesconto } from "./CalculoDesconto.js";
import { type Prod, agrupadorEstoque } from "./agrupadorEstoque.js";
import { buscarPorID } from "./BuscaId.js";
console.clear();

console.log("Executando exercicios: \n");

console.log(
  "exercicio 1) Calcular desconto:",
  calculoDesconto(4000, "ELETRONICOS")
);

const usuarios: User[] = [
  {
    id: 1,
    nome: "eduardo",
    email: "eduardo@email",
  },
  {
    id: 2,
    nome: "paulo",
    email: "paulo@email",
  },
];
interface Fruta {
  id: number;
  nome: string;
}

const frutas: Fruta[] = [
  {
    id: 1,
    nome: "banana",
  },
  {
    id: 2,
    nome: "maçã",
  },
];

console.log("\nexercicio 2)", FiltroUsuarios(usuarios));

const produtos: Prod[] = [
  {
    categoria: "camisas",
    quantidade: 200,
  },
  {
    categoria: "calças",
    quantidade: 300,
  },
  {
    categoria: "casacos",
    quantidade: 100,
  },
];

console.log("\nexercicio 3)", agrupadorEstoque(produtos));

console.log("\nexercicio 4)", buscarPorID(usuarios, 2));
console.log("\nexercicio 4)", buscarPorID(frutas, 2));
