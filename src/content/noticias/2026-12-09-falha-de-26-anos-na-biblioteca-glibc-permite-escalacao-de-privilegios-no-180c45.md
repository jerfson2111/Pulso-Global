---
titulo: "Falha de 26 anos na biblioteca glibc permite escalação de privilégios no Linux"
subtitulo: "Vulnerabilidade crítica afeta distribuições como Ubuntu e Debian, com pacotes de correção já disponibilizados pelos mantenedores."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-09T14:54:01.000Z"
tempo_leitura: 3
resumo_curto: "Uma falha histórica na GNU C Library presente desde novembro de 2000 abre brecha para atacantes locais elevarem privilégios. As principais distribuições Linux afetadas, incluindo Ubuntu e Debian, já liberaram correções de segurança."
pontos_chave:
  - "Falha na glibc existe desde novembro de 2000"
  - "Permite que atacantes locais obtenham privilégios elevados"
  - "Ubuntu e Debian já disponibilizam pacotes com correções oficiais"
o_que_aconteceu: "Os mantenedores da GNU C Library (glibc) divulgaram a existência de uma falha de segurança que acompanha o software desde novembro de 2000. A vulnerabilidade, catalogada como CVE-2026-136270 com pontuação CVSS de 7.8, pode permitir que um atacante local obtenha privilégios elevados por meio de programas setuid.\n\nA falha impacta versões da glibc entre a 2.2 e edições recentes, integradas nativamente a grandes distribuições do sistema operacional Linux. Diante do risco, pacotes de correção já foram disponibilizados para plataformas como Ubuntu e Debian."
por_que_importa: "Como a glibc é um componente essencial na base de grande parte do ecossistema Linux, vulnerabilidades nessa biblioteca exigem atenção imediata de administradores de sistemas para evitar invasões internas e escalações maliciosas de acesso."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html"
fonte_hash: "180c455b0154719c"
tags:
  - "ciberseguranca"
  - "linux"
  - "vulnerabilidade"
  - "ubuntu"
  - "debian"
destaque: false
---
