export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Quem pode participar do Minha Casa, Minha Vida?",
    answer:
      "Famílias com renda bruta de até R$ 8.000/mês que não possuam imóvel em seu nome e não tenham recebido subsídio habitacional federal anteriormente. O programa é voltado principalmente para aquisição da primeira moradia.",
  },
  {
    question: "Qual é a renda máxima para o programa?",
    answer:
      "A renda familiar bruta mensal máxima é de R$ 8.000. Acima desse valor, a família não se enquadra em nenhuma faixa do MCMV. Dentro desse limite, existem três faixas com condições diferentes de subsídio e taxa de juros.",
  },
  {
    question: "Posso usar o FGTS no financiamento?",
    answer:
      "Sim, desde que você tenha pelo menos 3 anos de trabalho sob regime do FGTS (não precisa ser consecutivo) e não tenha outro financiamento ativo com uso do FGTS. O saldo pode ser usado para entrada, amortização ou pagamento de parcelas, dentro dos limites da Caixa.",
  },
  {
    question: "Qual a diferença entre SAC e PRICE?",
    answer:
      "No SAC, as parcelas começam mais altas e diminuem ao longo do tempo, pois a amortização do saldo é constante. No PRICE, a parcela é fixa do início ao fim, mas você paga mais juros no total. O SAC costuma ser mais barato no longo prazo.",
  },
  {
    question: "O subsídio precisa ser devolvido?",
    answer:
      "Não. O subsídio do MCMV é um benefício do governo federal que reduz o valor financiado — você não precisa devolvê-lo, desde que cumpra as regras do programa (como usar o imóvel como moradia).",
  },
];
