---
titulo: "Nova falha IIS2Bleed no Windows expõe chaves e dados do ASP.NET"
subtitulo: "Vulnerabilidade crítica em servidores Microsoft permite leitura de memória e risco potencial de execução de código."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-09T15:52:58.000Z"
tempo_leitura: 3
resumo_curto: "Uma falha recém-descoberta no Microsoft Windows, batizada de IIS2Bleed, abre brechas para que atacantes não autenticados leiam memórias de servidores. A vulnerabilidade pode viabilizar a execução remota de código sob configurações específicas."
pontos_chave:
  - "Falha catalogada como CVE-2026-145705"
  - "Permite leitura de memória em servidores IIS/ASP.NET"
  - "Risco potencial de execução remota de código"
o_que_aconteceu: "Pesquisadores detalharam a vulnerabilidade IIS2Bleed (CVE-2026-145705) presente no Microsoft Windows, que afeta o gerenciamento de dados em servidores web sob determinadas configurações do IIS e do framework ASP.NET.\n\nA brecha possibilita que agentes externos não autenticados acessem dados confidenciais diretamente da memória do servidor, elevando o risco de comprometimento sistêmico e execução remota de código."
por_que_importa: "Servidores baseados em tecnologias Microsoft e ASP.NET formam a espinha dorsal de infraestruturas corporativas globais, tornando falhas de vazamento de memória alvos prioritários para exploração maliciosa.\n\nAdministradores de sistemas devem priorizar a aplicação de correções e auditorias de configuração para mitigar o risco de invasões."
fonte_nome: "BleepingComputer"
fonte_url: "https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/"
fonte_hash: "c9e11de9164cd187"
tags:
  - "ciberseguranca"
  - "microsoft"
  - "vulnerabilidade"
  - "windows"
destaque: false
---
