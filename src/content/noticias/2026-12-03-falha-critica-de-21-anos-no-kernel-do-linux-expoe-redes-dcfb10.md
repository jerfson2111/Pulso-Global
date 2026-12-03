---
titulo: "Falha crítica de 21 anos no kernel do Linux expõe redes"
subtitulo: "Vulnerabilidade no Netfilter permite que atacantes contornem regras de firewall com pacotes IPv6 manipulados."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-03T18:23:43.000Z"
tempo_leitura: 4
resumo_curto: "Uma falha de 21 anos no kernel do Linux foi descoberta permitindo que invasores burlem firewalls com pacotes IPv6. A vulnerabilidade recebeu alta pontuação de gravidade e não exige credenciais."
pontos_chave:
  - "A falha afeta o rastreamento de conexão Netfilter no kernel do Linux."
  - "Permite burlar regras de firewall usando pacotes IPv6 específicos."
  - "Recebeu pontuação de gravidade 9.1 e não requer credenciais para exploração."
o_que_aconteceu: "Foi identificada uma falha crítica de segurança com duas décadas de existência no kernel do Linux, registrada sob o identificador CVE-2026-139281. O problema ocorre no sistema de rastreamento de conexão Netfilter, permitindo que atacantes remotos enviem tráfego IPv6 manipulado para burlar regras de firewalls estaduais.\n\nA vulnerabilidade foi classificada com nota 9.1 de gravidade máxima pela Red Hat. A exploração se torna viável especificamente quando o tráfego IPv6 fragmentado atinge um kernel vulnerável, sem exigir qualquer tipo de interação do usuário ou credenciais de acesso."
por_que_importa: "O kernel do Linux é a base de grande parte da infraestrutura de servidores, nuvens e sistemas corporativos em todo o mundo. Falhas dessa magnitude exigem correções imediatas por parte dos administradores de sistemas para evitar invasões direcionadas."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html"
fonte_hash: "dcfb10888b4cb3bf"
tags:
  - "ciberseguranca"
  - "linux"
  - "vulnerabilidade"
  - "ipv6"
destaque: false
---
