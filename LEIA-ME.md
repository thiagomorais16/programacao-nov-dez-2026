# Programação de Senador Rui Palmeira

Extraia o ZIP inteiro. Abra a pasta no VS Code e abra index.html no navegador. A consulta funciona sem servidor.

## Atualizar a escala

1. Em programacao.js, procure a data com Ctrl+F, por exemplo 2027-01-02.
2. Troque o nome entre aspas. Para criar uma atividade, copie um bloco inteiro, das chaves de abertura até a vírgula depois da chave final. Cole dentro da lista, antes de `];`.
3. Salve com Ctrl+S e recarregue index.html. Escolha a pessoa para conferir as partes. Os meses e os nomes aparecem automaticamente.

Exemplo fictício de um bloco para um novo mês

```js
{
  data: "2027-07-03", tipo: "reuniao",
  titulo: "Reunião de sábado",
  partes: [
    ["Presidente", "Nome do presidente"],
    ["Leitor", "Nome do leitor"],
  ]
},
```

Use o formato ano-mês-dia com dois dígitos para mês e dia. Os tipos aceitos são reuniao, campo, apoio e limpeza. Pode haver vários blocos por dia. Em cada linha, escreva primeiro a tarefa e depois os responsáveis. Use vírgula ou barra entre nomes e mantenha a mesma grafia. Use "Não informado" para uma vaga sem responsável.

## Horários e documentos

Em config.js, altere os intervalos de horários, as notas de conferência e os avisos por mês. Para um horário novo, crie outro intervalo sem sobreposição. Para trocar um PDF, substitua o arquivo correspondente em pdfs. Para adicionar, inclua também uma linha em documentos, como ["Campo de março", "pdfs/campo-marco.pdf"]. As escalas são independentes dos PDFs. Atualize também programacao.js.

## Gerar uma cópia para celular

Com Node.js 18 ou mais recente, abra o terminal na pasta extraída e execute `node gerar.cjs`. O comando verifica as datas, os tipos e os PDFs e recria Programacao-SRP.html com os dados atuais. Não edite a cópia gerada. Para mudar o visual, edite estilo.css e index.html. A lógica está em app.js.

As alterações ficam na sua cópia. O site online só muda com uma nova publicação. O HTML offline inclui o histórico e todos os PDFs, mesmo quando a tela está filtrada por nome. Para enviar só as designações de uma pessoa, selecione o nome e use Compartilhar no dia desejado.
