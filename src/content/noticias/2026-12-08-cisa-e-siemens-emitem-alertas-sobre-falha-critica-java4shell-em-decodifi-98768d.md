---
titulo: "Cisa e Siemens emitem alertas sobre falha crítica 'Java4Shell' em decodificador"
subtitulo: "Vulnerabilidade de corrupção de memória afeta o projeto OpenJDK e sistemas industriais que utilizam arquiteturas específicas."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-08T12:00:00.000Z"
tempo_leitura: 3
resumo_curto: "Uma falha crítica identificada no decodificador Base64 do OpenJDK HotSpot JVM, apelidada de 'Java4Shell', foi alvo de alertas de segurança. A vulnerabilidade de escrita fora dos limites pode permitir a execução arbitrária de código em sistemas afetados."
pontos_chave:
  - "Falha rastreada como CVE-2026-114938 no OpenJDK HotSpot JVM"
  - "Vulnerabilidade afeta chips Intel e AMD com suporte a AVX-512 VBMI"
  - "Siemens prepara correções e recomenda mitigações imediatas"
o_que_aconteceu: "Atualizações de segurança liberadas pelo projeto OpenJDK abordaram uma vulnerabilidade crítica no decodificador Base64 baseado em hardware no OpenJDK HotSpot JVM, conhecida como 'Java4Shell' e catalogada sob a CVE-2026-114938. A falha consiste em uma escrita fora dos limites baseada em heap, capaz de permitir que um atacante remoto não autenticado corrompa a memória e execute código arbitrário.\n\nPara que os sistemas fiquem expostos, condições específicas precisam ser atendidas, incluindo o uso de runtimes de Java afetados e processadores Intel ou AMD compatíveis com a arquitetura x86-64 com AVX-512 VBMI. A Siemens informou que está preparando correções e recomenda mitigações para os produtos impactados."
por_que_importa: "A descoberta de falhas em componentes fundamentais de infraestrutura de software e bibliotecas de linguagem representa riscos severos para ambientes corporativos e industriais globais, exigindo ação rápida dos administradores de sistemas."
fonte_nome: "CISA Advisories"
fonte_url: "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-05"
fonte_hash: "98768d50f2230d74"
tags:
  - "ciberseguranca"
  - "vulnerabilidade"
  - "java"
  - "siemens"
destaque: false
---
