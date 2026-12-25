---
titulo: "Adminer corrige falha crítica de execução remota de código"
subtitulo: "Mantenedor avalia vulnerabilidade com nota máxima de gravidade, enquanto imagem oficial Docker continua afetada."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-25T15:53:47.000Z"
tempo_leitura: 3
resumo_curto: "O Adminer lançou a versão 6.3.4 para corrigir uma falha crítica de segurança que permitia a execução de código em servidores web sem autenticação. A vulnerabilidade afeta o código de conexão PostgreSQL e impacta a imagem oficial no Docker."
pontos_chave:
  - "Versão 6.3.4 do Adminer corrige falha de pré-autenticação RCE"
  - "Mantenedor atribui nota 9.8 de gravidade à vulnerabilidade"
  - "Imagem oficial do Docker ainda distribui a versão vulnerável"
o_que_aconteceu: "O Adminer disponibilizou a versão 6.3.4 para mitigar uma vulnerabilidade crítica de execução remota de código (RCE) anterior à autenticação. A falha permitia que visitantes sem conta executassem código no servidor web por meio da página de login, explorando o código de conexão do gerenciador de banco de dados com o PostgreSQL.\n\nO mantenedor do projeto classificou a falha com 9.8 de gravidade em um boletim de segurança. A organização alertou que a imagem oficial do Docker do Adminer continua enviando a versão vulnerável, exigindo atenção imediata dos administradores para atualizações."
por_que_importa: "Ferramentas de gerenciamento de banco de dados acessíveis via web são alvos frequentes de atacantes automatizados. A presença de uma falha de execução remota sem autenticação em imagens padrão do Docker representa um risco severo para ambientes de produção em diversas organizações."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html"
fonte_hash: "6db379bbc81eb79d"
tags:
  - "ciberseguranca"
  - "adminer"
  - "docker"
  - "vulnerabilidade"
destaque: false
---
