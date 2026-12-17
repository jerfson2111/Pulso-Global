---
titulo: "Nova falha 'Dirty Wrap' no kernel Linux permite escalação de privilégios"
subtitulo: "Vulnerabilidade em kTLS afeta distribuições principais e pode permitir fuga de contêineres Docker."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-16T19:26:51.000Z"
tempo_leitura: 4
resumo_curto: "Uma nova falha crítica descoberta no kernel do Linux, rastreada como CVE-2026-145930, permite que usuários locais sem privilégios obtenham acesso total de root. O problema afeta o subsistema de criptografia TLS."
pontos_chave:
  - "Falha identificada como CVE-2026-145930"
  - "Afeta subsistema kTLS do kernel Linux"
  - "Permite ganho de root e fuga de contêiner"
o_que_aconteceu: "Pesquisadores de segurança divulgaram uma nova vulnerabilidade no kernel do Linux, batizada de 'Dirty Wrap' e catalogada sob a identificação CVE-2026-145930. A falha reside no kTLS, o componente do kernel responsável por gerenciar a criptografia TLS para programas.\n\nEm sistemas afetados, a vulnerabilidade permite que um usuário local sem privilégios eleve seus acessos até o nível de root. Sob determinadas condições, pesquisadores também demonstraram que a brecha pode ser utilizada para escapar de ambientes isolados em contêineres Docker em direção ao sistema hospedeiro."
por_que_importa: "Como o kernel Linux e contêineres formam a espinha dorsal de servidores corporativos, infraestruturas de nuvem e serviços web em todo o mundo, falhas de escalação de privilégios exigem patches imediatos para mitigar riscos de invasão massiva."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html"
fonte_hash: "9899deee36c60c27"
tags:
  - "linux"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "kernel"
destaque: false
---
