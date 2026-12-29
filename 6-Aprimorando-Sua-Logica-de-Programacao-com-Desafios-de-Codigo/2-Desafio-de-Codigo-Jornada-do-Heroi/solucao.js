// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

const posicaoInicial = parseInt(gets());
const totalPassos = parseInt(gets());

const posicaoFinal = posicaoInicial + totalPassos;

print("Posicao final do heroi:", posicaoFinal);
