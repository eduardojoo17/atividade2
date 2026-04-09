export enum Status {
  pendente,
  enviado,
  entregue,
}

const mensagemStatus = (status: Status):string=>{
  let mensagem: string;
  switch (status) {
    case StatusEnum.pendente: 
    mensagem= "seu pedido esta sendo preparado"
      
      break;

      case StatusEnum.enviado: 
      mensagem= "seu pedido ja saiu para entrega"
      
      break;
      case StatusEnum.entregue: 
      mensagem= "pedido entregue, obrigado por comprar conosco"
      
      break;
      default mensagem= "status invalido"

  
    
  }
  return mensagem
};
