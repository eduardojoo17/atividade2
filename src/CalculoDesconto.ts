export const calculoDesconto = (valor: number, categoria: string) => {
  if (categoria === "ELETRONICOS") {
    return valor * 0.9;
  }

  if (categoria === "VESTUARIO") {
    return valor * 0.95;
  }
  return -1;
};
