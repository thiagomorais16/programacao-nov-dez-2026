// Horários regulares. O fim do intervalo está incluído.
const semana = [
  ["Terça · Feira e carrinho", "6h30 às 11h"],
  ["Quarta · Casa em casa", "8h10 · Thiago"],
  ["Quinta · Estudos e revisitas", "8h10 · Oscar"],
  ["Quinta e sexta · Casa em casa", "16h30 · Oscar"],
  ["Sexta · Cartas", "8h10 · Oscar"],
  ["Sábado · Casa em casa", "8h10 · Thiago"],
];
const horarios = [
  { inicio: "2026-11", fim: "2026-12", linhas: [...semana, ["Domingo · Campo rural ou cidade", "8h45 · David / Thiago"]] },
  { inicio: "2027-01", fim: "2027-02", linhas: [...semana, ["Domingo · Campo rural ou cidade", "8h45 · Thiago"]] },
];

const avisosCampo = {
  "2027-02": "23/02 · Duplas a confirmar. O PDF indica 29/12 na última linha de fevereiro."
};
const notas = [
  "O PDF de campo diz 2026. As terças de janeiro e fevereiro coincidem com 2027. O domingo segue às 8h45.",
  "A última linha de fevereiro traz 29/12. Sem data confirmada, as duplas são Marileide C. e Jéssica às 6h30, Marileide S. e Zélia às 8h e Oscar e Thiago às 9h30.",
  "Em fevereiro, o apoio segue os números das datas, pois os dias da semana estavam invertidos. Em 17/02, “Giseli” foi agrupada com Gisele. Em 24/02, o PDF traz Oscar e Thiago entre as partes 9 e 10. Confirme a distribuição.",
  "Em 19/12/2026 consta assembleia nas escalas de apoio e limpeza. A lista de presidência também traz nomes para o dia.",
];
// Cada PDF fica na pasta pdfs.
const documentos = [
  ["Campo 2027", "pdfs/upload0.pdf"],
  ["Reuniões de fevereiro 2027", "pdfs/upload1.pdf"],
  ["Reuniões de janeiro 2027", "pdfs/upload2.pdf"],
  ["Limpeza 2027", "pdfs/upload3.pdf"],
  ["Apoio 2027", "pdfs/upload4.pdf"],
  ["Presidência 2027", "pdfs/upload5.pdf"],
  ["Campo 2026", "pdfs/old0.pdf"],
  ["Reuniões de dezembro 2026", "pdfs/old1.pdf"],
  ["Reuniões de novembro 2026", "pdfs/old2.pdf"],
  ["Limpeza 2026", "pdfs/old3.pdf"],
  ["Apoio 2026", "pdfs/old4.pdf"],
  ["Presidência 2026", "pdfs/old5.pdf"],
];

// Aviso exibido ao abrir a página. Deixe vazio para ocultar.
const avisoGeral = "Já estão disponíveis as escalas de janeiro e fevereiro de 2027.";
// Cole apenas o App ID público do OneSignal. Nunca coloque uma chave REST aqui.
const oneSignalAppId = "";
