---
titulo: "Pesquisador do Google descobre nova forma de acionar falha crítica no kernel Linux"
subtitulo: "Pesquisa do Google Project Zero demonstra que vulnerabilidade no código TCP pode ser explorada por meio de conexão simples."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-19T07:23:54.000Z"
tempo_leitura: 3
resumo_curto: "Um pesquisador do Google Project Zero publicou uma falha crítica no código TCP do kernel Linux que pode ser acionada por uma única conexão TCP comum. A descoberta prova que servidores vulneráveis não estão protegidos apenas pela ausência do Multipath TCP."
pontos_chave:
  - "Falha descoberta no código TCP do kernel Linux"
  - "Exploração viável por meio de uma conexão comum"
  - "Correção de segurança está disponível desde outubro"
o_que_aconteceu: "O pesquisador Jann Horn, do Google Project Zero, demonstrou em testes de laboratório que uma falha crítica no código TCP do kernel Linux pode ser acionada através de uma única conexão TCP ordinária. Os resultados indicam que os servidores continuam sob risco mesmo quando o recurso Multipath TCP está desativado.\n\nDurante os testes realizados em um kernel modificado, a exploração foi conduzida sem a dependência de arquiteturas complexas de rede. Uma correção oficial para a vulnerabilidade em questão tem sido disponibilizada pelas equipes de desenvolvimento desde outubro."
por_que_importa: "O kernel Linux sustenta grande parte da infraestrutura digital global, incluindo servidores corporativos e ambientes de nuvem. Demonstrar que falhas complexas podem ser acionadas por vias mais simples reforça a urgência na aplicação imediata de patches de segurança."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html"
fonte_hash: "237f9ceaedca1265"
tags:
  - "linux"
  - "ciberseguranca"
  - "google"
  - "vulnerabilidade"
  - "tcp"
destaque: false
---
