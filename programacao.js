// Edite aqui. Cada bloco representa uma atividade de um dia.
// Use AAAA-MM-DD e separe participantes com vírgula ou barra.
const programacao = [

  // 2026-07
  {
    data: "2026-07-04", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-07-11", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Semana da visita"],
    ]
  },
  {
    data: "2026-07-18", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-07-25", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "David"],
      ["Leitor", "—"],
    ]
  },

  // 2026-08
  {
    data: "2026-08-01", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Congresso"],
      ["Leitor", "Congresso"],
    ]
  },
  {
    data: "2026-08-08", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-08-15", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-08-22", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-08-29", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "David"],
      ["Leitor", "Oscar"],
    ]
  },

  // 2026-09
  {
    data: "2026-09-05", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-09-12", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-09-19", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-09-26", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },

  // 2026-10
  {
    data: "2026-10-03", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-10-10", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-10-17", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-10-24", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-10-31", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "David"],
      ["Leitor", "Oscar"],
    ]
  },

  // 2026-11
  {
    data: "2026-11-03", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "Mariangela, Vanessa"],
      ["9h30 às 11h", "Gisele, Marileide C."],
    ]
  },
  {
    data: "2026-11-04", tipo: "reuniao",
    titulo: "Jeremias 49–50",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 01 / oração", "Oscar"],
      ["Ajude outros a se beneficiar da misericórdia de Jeová", "Stream"],
      ["Joias espirituais", "Oscar"],
      ["Leitura da Bíblia", "Stream"],
      ["Iniciando conversas — casa em casa", "Marileide C. / Gisele"],
      ["Cultivando o interesse — casa em casa", "Mariangela / Zélia"],
      ["Fazendo discípulos — demonstração", "Raquel / Marileide S."],
      ["Nunca se esqueça do que Jeová se lembra", "David"],
      ["Estudo bíblico de congregação — dirigente/leitor", "Oscar / David"],
      ["Cântico final 33 / oração", "David"],
    ]
  },
  {
    data: "2026-11-04", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "David"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-11-04", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Oscar, Marileide S., Mariangela, Vanessa"],
    ]
  },
  {
    data: "2026-11-07", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-11-07", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-11-07", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Laura, Cida, Gisele"],
    ]
  },
  {
    data: "2026-11-10", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "David, Carla"],
      ["9h30 às 11h", "Raquel, Mariangela"],
    ]
  },
  {
    data: "2026-11-11", tipo: "reuniao",
    titulo: "Jeremias 51–52",
    partes: [
      ["Presidente", "David"],
      ["Cântico 98 / oração", "David"],
      ["Não siga o exemplo de Zedequias", "Oscar"],
      ["Joias espirituais", "David"],
      ["Leitura da Bíblia", "Thiago"],
      ["Iniciando conversas — de casa em casa", "Laura / Cida"],
      ["Iniciando conversas — de casa em casa", "Amanda / Carla"],
      ["Discurso", "Oscar"],
      ["Nossos donativos dão glória ao belo nome de Jeová", "David"],
      ["Estudo bíblico — dirigente/leitor", "Thiago / Oscar"],
      ["Cântico 150 / oração", "Thiago"],
    ]
  },
  {
    data: "2026-11-11", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-11-11", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Thiago, Adriana, Zélia, Vanessa"],
    ]
  },
  {
    data: "2026-11-14", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-11-14", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-11-14", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Marileide C., Cida, Raquel"],
    ]
  },
  {
    data: "2026-11-17", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Vanessa, Marileide S."],
      ["8h às 9h30", "David, Carla"],
      ["9h30 às 11h", "Gisele, Adriana"],
    ]
  },
  {
    data: "2026-11-18", tipo: "reuniao",
    titulo: "Lamentações 1–2",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 28 / oração", "Thiago"],
      ["Uma reação compreensível diante de uma terrível perda", "David"],
      ["Joias espirituais", "Thiago"],
      ["Leitura da Bíblia", "Stream"],
      ["Iniciando conversas — testemunho informal", "Vanessa / Raquel"],
      ["Cultivando o interesse — testemunho público", "Gisele / Adriana"],
      ["O que você diria?", "David"],
      ["Não se esqueça de nossos irmãos e irmãs inativos", "Oscar"],
      ["Estudo bíblico de congregação", "Thiago / Oscar"],
      ["Cântico 75", "Thiago"],
    ]
  },
  {
    data: "2026-11-18", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "David"],
      ["Volante", "Vanessa"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-11-18", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "David, Carla, Mariangela, Adriana"],
    ]
  },
  {
    data: "2026-11-21", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-11-21", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Vanessa"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-11-21", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Laura, Cida, Gisele"],
    ]
  },
  {
    data: "2026-11-24", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "Vanessa, Raquel"],
      ["9h30 às 11h", "Marileide C., Zélia"],
    ]
  },
  {
    data: "2026-11-25", tipo: "reuniao",
    titulo: "Lamentações 3–5",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 158 / oração", "Oscar"],
      ["Não desista quando passar por provações", "Thiago"],
      ["Joias espirituais", "Oscar"],
      ["Leitura da Bíblia", "David"],
      ["Iniciando conversas — casa em casa", "Marileide S. / Zélia"],
      ["Cultivando o interesse — testemunho informal", "Cida / Mariangela"],
      ["Discurso", "Stream"],
      ["Ajude os cuidadores a não desanimar", "Thiago"],
      ["Estudo bíblico de congregação", "David / Thiago"],
      ["Cântico 74", "David"],
    ]
  },
  {
    data: "2026-11-25", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "David"],
      ["Volante", "Mariangela"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-11-25", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Oscar, Marileide S., Vanessa, Mariangela"],
    ]
  },
  {
    data: "2026-11-28", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-11-28", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Mariangela"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-11-28", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Raquel, Marileide C., Zélia"],
    ]
  },

  // 2026-12
  {
    data: "2026-12-01", tipo: "reuniao",
    titulo: "Ezequiel 1–2",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 33 / oração", "Oscar"],
      ["Acompanhe o passo do carro celestial de Jeová", "Thiago"],
      ["Joias espirituais", "Oscar"],
      ["Leitura da Bíblia", "Thiago"],
      ["Iniciando conversas — casa em casa", "Mariangela / Amanda"],
      ["Fazendo discípulos — testemunho informal", "Vanessa / Gisele"],
      ["Discurso", "David"],
      ["Necessidades locais", "Thiago"],
      ["Discurso de serviço — dirigente/leitor", "Antônio Cabral"],
      ["Cântico final / oração", "David"],
    ]
  },
  {
    data: "2026-12-01", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "Raquel, Vanessa"],
      ["9h30 às 11h", "Gisele, Zélia"],
    ]
  },
  {
    data: "2026-12-01", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "David"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-12-01", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Thiago, Zélia, Adriana, Mariangela"],
    ]
  },
  {
    data: "2026-12-05", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-12-05", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2026-12-05", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Amanda, Gisele, Cida"],
    ]
  },
  {
    data: "2026-12-08", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Mariangela, Adriana"],
      ["8h às 9h30", "David, Carla"],
      ["9h30 às 11h", "Raquel, Marileide C."],
    ]
  },
  {
    data: "2026-12-09", tipo: "reuniao",
    titulo: "Ezequiel 3–4",
    partes: [
      ["Presidente", "David"],
      ["Cântico 71 / oração", "David"],
      ["Por que não temos medo de pregar?", "Oscar"],
      ["Joias espirituais", "David"],
      ["Leitura da Bíblia", "Thiago"],
      ["Iniciando conversas — de casa em casa", "Laura / Gisele"],
      ["Iniciando conversas — testemunho público", "Marileide S. / Marileide C."],
      ["Fazendo discípulos — demonstração", "Carla / Mariangela"],
      ["Necessidades locais", "Oscar"],
      ["Estudo bíblico — dirigente/leitor", "Thiago / Oscar"],
      ["Cântico 7 / oração", "Thiago"],
    ]
  },
  {
    data: "2026-12-09", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-12-09", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "David, Carla, Vanessa, Adriana"],
    ]
  },
  {
    data: "2026-12-12", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-12-12", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-12-12", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Raquel, Zélia, Mariangela"],
    ]
  },
  {
    data: "2026-12-15", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "Raquel, Adriana"],
      ["9h30 às 11h", "Vanessa, Gisele"],
    ]
  },
  {
    data: "2026-12-16", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Assembleia"],
      ["Volante", "Assembleia"],
      ["Áudio e vídeo", "Assembleia"],
    ]
  },
  {
    data: "2026-12-16", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["—", "Assembleia"],
    ]
  },
  {
    data: "2026-12-19", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2026-12-19", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Assembleia"],
      ["Volante", "Assembleia"],
      ["Áudio e vídeo", "Assembleia"],
    ]
  },
  {
    data: "2026-12-19", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["—", "Assembleia"],
    ]
  },
  {
    data: "2026-12-22", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "David, Carla"],
      ["9h30 às 11h", "Marileide C., Zélia"],
    ]
  },
  {
    data: "2026-12-23", tipo: "reuniao",
    titulo: "Ezequiel 7–8",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 128 / oração", "Thiago"],
      ["O dia de Jeová virá na hora certa", "David"],
      ["Joias espirituais", "Thiago"],
      ["Leitura da Bíblia", "Oscar"],
      ["Iniciando conversas — casa em casa", "Cida / Vanessa"],
      ["Cultivando o interesse — casa em casa", "Zélia / Gisele"],
      ["Fazendo discípulos — demonstração", "Adriana / Raquel"],
      ["Pense nas consequências", "Oscar"],
      ["Estudo bíblico de congregação", "David / Oscar"],
      ["Cântico 154", "Oscar"],
    ]
  },
  {
    data: "2026-12-23", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "David"],
    ]
  },
  {
    data: "2026-12-23", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Oscar, Marileide S., Telma, Vanessa"],
    ]
  },
  {
    data: "2026-12-26", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "David"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2026-12-26", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2026-12-26", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após reunião", "Laura, Cida, Marileide C."],
    ]
  },
  {
    data: "2026-12-29", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Thiago"],
      ["8h às 9h30", "David, Carla"],
      ["9h30 às 11h", "Telma, Adriana"],
    ]
  },
  {
    data: "2026-12-30", tipo: "reuniao",
    titulo: "Ezequiel 9–10",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 119 / oração", "Oscar"],
      ["Ajude outros a sobreviver ao Armagedom", "Thiago"],
      ["Joias espirituais", "Oscar"],
      ["Leitura da Bíblia", "Stream"],
      ["Iniciando conversas — de casa em casa", "Gisele / Cida"],
      ["Cultivando o interesse — de casa em casa", "Raquel / Marileide C."],
      ["Explicando suas crenças — demonstração", "Marileide S. / Amanda"],
      ["Salve a si mesmo e a quem escuta você", "Thiago"],
      ["Estudo bíblico de congregação", "David / Thiago"],
      ["Cântico 135", "David"],
    ]
  },
  {
    data: "2026-12-30", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "David"],
      ["Volante", "Carla"],
      ["Áudio e vídeo", "Thiago"],
    ]
  },
  {
    data: "2026-12-30", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após reunião", "Thiago, Adriana, Zélia, Telma"],
    ]
  },

  // 2027-01
  {
    data: "2027-01-02", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-01-02", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Vanessa"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2027-01-02", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Laura, Cida, Ryandra"],
    ]
  },
  {
    data: "2027-01-05", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Mariangela, Telma"],
      ["8h às 9h30", "Raquel, Vanessa"],
      ["9h30 às 11h", "Jéssica, Thiago"],
    ]
  },
  {
    data: "2027-01-06", tipo: "reuniao",
    titulo: "Ezequiel 11–12",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 83 · Oração inicial", "Thiago"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Acompanhe o passo do carro celestial de Jeová · 10 min", "Stream"],
      ["2. Joias espirituais · 10 min", "Thiago"],
      ["3. Leitura da Bíblia · Até 4 min", "Stream"],
      ["4. Cultivando o interesse · Casa em casa · 3 min", "Ryandra / Jéssica"],
      ["5. Cultivando o interesse · Testemunho informal · 4 min", "Mariangela / Raquel"],
      ["6. O que você diria? · 5 min", "Thiago"],
      ["Cântico 2", ""],
      ["7. Necessidades locais · 15 min", "Thiago"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Thiago"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 164 · Oração final", "Thiago"],
    ]
  },
  {
    data: "2027-01-06", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Vanessa"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Mariangela"],
    ]
  },
  {
    data: "2027-01-06", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Thiago, Telma, Mariangela, Vanessa"],
    ]
  },
  {
    data: "2027-01-09", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Não informado"],
    ]
  },
  {
    data: "2027-01-09", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Jéssica"],
      ["Volante", "Mariangela"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-01-09", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Jéssica, Marileide C., Raquel"],
    ]
  },
  {
    data: "2027-01-12", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Thiago, Jéssica"],
      ["8h às 9h30", "Raquel, Telma"],
      ["9h30 às 11h", "Vanessa, Marileide C."],
    ]
  },
  {
    data: "2027-01-13", tipo: "reuniao",
    titulo: "Ezequiel 13–14",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 39 · Oração inicial", "Thiago"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Jeová valoriza seus esforços de fazer o que é certo · 10 min", "Stream"],
      ["2. Joias espirituais · 10 min", "Thiago"],
      ["3. Leitura da Bíblia · Até 4 min", "Stream"],
      ["4. Iniciando conversas · Testemunho informal · 3 min", "Vanessa / Laura"],
      ["5. Cultivando o interesse · Testemunho informal · 4 min", "Telma / Marileide C."],
      ["6. Explicando suas crenças · Demonstração · 5 min", "Jéssica / Cida"],
      ["Cântico 56", ""],
      ["7. Desenvolva uma forte identidade cristã enquanto você é jovem · 15 min", "Thiago"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Thiago"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 98 · Oração final", "Thiago"],
    ]
  },
  {
    data: "2027-01-13", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Jéssica"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-01-13", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Telma, Laura, Cida, Ryandra"],
    ]
  },
  {
    data: "2027-01-16", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Não informado"],
    ]
  },
  {
    data: "2027-01-16", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Vanessa"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-01-16", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Vanessa, Marileide C., Raquel"],
    ]
  },
  {
    data: "2027-01-19", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Vanessa, Telma"],
      ["8h às 9h30", "Thiago, Jéssica"],
      ["9h30 às 11h", "Marileide C., Raquel"],
    ]
  },
  {
    data: "2027-01-20", tipo: "reuniao",
    titulo: "Ezequiel 15–16",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 130 · Oração inicial", "Oscar"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Não sentirei mais ofendido · 10 min", "Thiago"],
      ["2. Joias espirituais · 10 min", "Oscar"],
      ["3. Leitura da Bíblia · Até 4 min", "Thiago"],
      ["4. Iniciando conversas · Testemunho informal · 3 min", "Adriana / Zélia"],
      ["5. Cultivando o interesse · Casa em casa · 4 min", "Stream"],
      ["6. Discurso · 5 min", "Thiago"],
      ["Cântico 58", ""],
      ["7. Não se esqueça de voltar · 15 min", "Thiago"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Oscar / Thiago"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 159 · Oração final", "Thiago"],
    ]
  },
  {
    data: "2027-01-20", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Vanessa"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-01-20", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Thiago, Jéssica, Vanessa"],
    ]
  },
  {
    data: "2027-01-23", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Não informado"],
    ]
  },
  {
    data: "2027-01-23", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Marileide S."],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-01-23", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Laura, Cida, Ryandra"],
    ]
  },
  {
    data: "2027-01-26", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Thiago, Oscar"],
      ["8h às 9h30", "Marileide S., Adriana"],
      ["9h30 às 11h", "Gisele, Zélia"],
    ]
  },
  {
    data: "2027-01-27", tipo: "reuniao",
    titulo: "Ezequiel 17–18",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 30 · Oração inicial", "Thiago"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Jeová nos considera responsáveis pelas nossas ações · 10 min", "Oscar"],
      ["2. Joias espirituais · 10 min", "Thiago"],
      ["3. Leitura da Bíblia · Até 4 min", "Oscar"],
      ["4. Fazendo discípulos · Discurso · 2 min", "Thiago"],
      ["5. Fazendo discípulos · Demonstração · 3 min", "Raquel / Ryandra"],
      ["6. Fazendo discípulos · Demonstração · 3 min", "Jéssica / Marileide S."],
      ["7. Fazendo discípulos · Demonstração · 4 min", "Vanessa / Gisele"],
      ["Cântico 3", ""],
      ["8. Confie em Jeová ao passar por problemas de saúde · 15 min", "Oscar"],
      ["9. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Thiago / Oscar"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 94 · Oração final", "Oscar"],
    ]
  },
  {
    data: "2027-01-27", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Marileide S."],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-01-27", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Oscar, Marileide S., Adriana, Zélia"],
    ]
  },
  {
    data: "2027-01-30", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-01-30", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-01-30", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Gisele, Marileide C., Raquel"],
    ]
  },

  // 2027-02
  {
    data: "2027-02-02", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Oscar, Marileide S."],
      ["8h às 9h30", "Marileide C., Adriana"],
      ["9h30 às 11h", "Raquel, Telma"],
    ]
  },
  {
    data: "2027-02-03", tipo: "reuniao",
    titulo: "Ezequiel 19–20",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 11 · Oração inicial", "Oscar"],
      ["Comentários iniciais · 1 min", ""],
      ["1. “Agi por causa do meu próprio nome” · 10 min", "Thiago"],
      ["2. Joias espirituais · 10 min", "Oscar"],
      ["3. Leitura da Bíblia · Até 4 min", "Thiago"],
      ["4. O que você diria? · Consideração · Casa em casa · 5 min", "Oscar"],
      ["5. Cultivando o interesse · Casa em casa · 2 min", "Laura / Raquel"],
      ["6. Discurso · 5 min", "Thiago"],
      ["Cântico 76", ""],
      ["7. Como podemos continuar zelosos no ministério · 15 min", "Oscar"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Thiago / Oscar"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 128 · Oração final", "Thiago"],
    ]
  },
  {
    data: "2027-02-03", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-02-03", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Thiago, Jéssica, Zélia, Adriana"],
    ]
  },
  {
    data: "2027-02-06", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-02-06", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-02-06", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Gisele, Marileide C., Adriana"],
    ]
  },
  {
    data: "2027-02-09", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Telma, Vanessa"],
      ["8h às 9h30", "Oscar, Thiago"],
      ["9h30 às 11h", "Gisele, Zélia"],
    ]
  },
  {
    data: "2027-02-10", tipo: "reuniao",
    titulo: "Ezequiel 21–22",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 122 · Oração inicial", "Thiago"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Continue moralmente puro num mundo impuro · 10 min", "Oscar"],
      ["2. Joias espirituais · 10 min", "Thiago"],
      ["3. Leitura da Bíblia · Até 4 min", "Oscar"],
      ["4. Iniciando conversas · Testemunho público · 3 min", "Amanda / Jéssica"],
      ["5. Cultivando o interesse · Casa em casa · 4 min", "Cida / Marileide S."],
      ["6. Explicando suas crenças · Demonstração · 5 min", "Vanessa / Gisele"],
      ["Cântico 104", ""],
      ["7. Não deixe que nada o impeça de servir a Jeová com uma consciência limpa · 15 min", "Thiago"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Oscar / Thiago"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 114 · Oração final", "Oscar"],
    ]
  },
  {
    data: "2027-02-10", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Adriana"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-02-10", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Caio, Telma, Raquel, Vanessa"],
    ]
  },
  {
    data: "2027-02-13", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-02-13", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Marileide S."],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-02-13", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Gisele, Marileide C., Raquel"],
    ]
  },
  {
    data: "2027-02-16", tipo: "campo",
    titulo: "Feira e carrinho",
    partes: [
      ["6h30 às 8h", "Thiago, Jéssica"],
      ["8h às 9h30", "Vanessa, Gisele"],
      ["9h30 às 11h", "Raquel, Adriana"],
    ]
  },
  {
    data: "2027-02-17", tipo: "reuniao",
    titulo: "Ezequiel 23–24",
    partes: [
      ["Presidente", "Oscar"],
      ["Cântico 49 · Oração inicial", "Oscar"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Aprenda da ilustração sobre Oolá e Oolibá · 10 min", "Thiago"],
      ["2. Joias espirituais · 10 min", "Oscar"],
      ["3. Leitura da Bíblia · Até 4 min", "Stream"],
      ["4. Iniciando conversas · Casa em casa · 3 min", "Gisele / Ryandra"],
      ["5. Cultivando o interesse · Testemunho informal · 4 min", "Raquel / Telma"],
      ["6. Discurso · 5 min", "Thiago"],
      ["Cântico 73", ""],
      ["7. Relatório anual de serviço · 15 min", "Oscar"],
      ["8. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Thiago / Oscar"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 124 · Oração final", "Thiago"],
    ]
  },
  {
    data: "2027-02-17", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Marileide S."],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-02-17", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Oscar, Marileide S., Caio, Zélia"],
    ]
  },
  {
    data: "2027-02-20", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-02-20", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-02-20", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Cida, Ryandra, Laura"],
    ]
  },
  {
    data: "2027-02-24", tipo: "reuniao",
    titulo: "Ezequiel 25–26",
    partes: [
      ["Presidente", "Thiago"],
      ["Cântico 107 · Oração inicial", "Thiago"],
      ["Comentários iniciais · 1 min", ""],
      ["1. Aprenda de como Israel lidou com outras nações · 10 min", "Stream"],
      ["2. Joias espirituais · 10 min", "Thiago"],
      ["3. Leitura da Bíblia · Até 4 min", "Stream"],
      ["4. Fazendo discípulos · Discurso · 2 min", "Thiago"],
      ["5. Fazendo discípulos · Demonstração · 3 min", "Marileide S. / Vanessa"],
      ["6. Fazendo discípulos · Demonstração · 3 min", "Marileide C. / Jéssica"],
      ["7. Fazendo discípulos · Demonstração · 4 min", "Zélia / Adriana"],
      ["Cântico 64", ""],
      ["8. Necessidades locais · 10 min", "Thiago"],
      ["9. Campanha da Celebração · Início em 27 de fevereiro · 5 min", "A confirmar"],
      ["10. Estudo bíblico de congregação · Dirigente / leitor · 30 min", "Oscar / Thiago (a confirmar)"],
      ["Comentários finais · Até 3 min", ""],
      ["Cântico 35 · Oração final", "Oscar"],
    ]
  },
  {
    data: "2027-02-24", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Thiago"],
      ["Volante", "Raquel"],
      ["Áudio e vídeo", "Vanessa"],
    ]
  },
  {
    data: "2027-02-24", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Semanal e após a reunião", "Oscar, Marileide S., Telma, Vanessa"],
    ]
  },
  {
    data: "2027-02-27", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
  {
    data: "2027-02-27", tipo: "apoio",
    titulo: "Apoio à reunião",
    partes: [
      ["Indicador", "Oscar"],
      ["Volante", "Vanessa"],
      ["Áudio e vídeo", "Jéssica"],
    ]
  },
  {
    data: "2027-02-27", tipo: "limpeza",
    titulo: "Limpeza do Salão",
    partes: [
      ["Após a reunião", "Cida, Ryandra, Laura"],
    ]
  },

  // 2027-03
  {
    data: "2027-03-06", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-03-13", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-03-20", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-03-27", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },

  // 2027-04
  {
    data: "2027-04-03", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-04-10", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-04-17", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-04-24", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },

  // 2027-05
  {
    data: "2027-05-01", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-05-08", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-05-15", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-05-22", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-05-29", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },

  // 2027-06
  {
    data: "2027-06-05", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-06-12", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-06-19", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Thiago"],
      ["Leitor", "Thiago"],
    ]
  },
  {
    data: "2027-06-26", tipo: "reuniao",
    titulo: "Reunião de sábado",
    partes: [
      ["Presidente", "Oscar"],
      ["Leitor", "Oscar"],
    ]
  },
];
