---
titulo: "Siemens emite alerta de falha crítica no SENTRON 7KT PAC1261"
subtitulo: "Vulnerabilidade no gerenciador de dados afeta o tratamento de conexões IPv4 do kernel Linux e exige atenção de setores críticos."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-15T12:00:00.000Z"
tempo_leitura: 3
resumo_curto: "A Siemens emitiu um alerta de segurança envolvendo o SENTRON 7KT PAC1261 Data Manager devido a uma vulnerabilidade crítica de uso após liberação (use-after-free). A falha no kernel do Linux pode permitir corrupção de memória ou negação de serviço."
pontos_chave:
  - "Afeta o SENTRON 7KT PAC1261 Data Manager globalmente."
  - "Falha do tipo use-after-free no tratamento de IPv4 do Linux."
  - "Risco de negação de serviço e execução de código arbitrário."
o_que_aconteceu: "A Siemens divulgou um alerta sobre o componente SENTRON 7KT PAC1261 Data Manager, que foi afetado pela vulnerabilidade CVE-2026-98432. O problema consiste em uma falha de use-after-free no gerenciamento de conexões TCP IPv4 do kernel Linux.\n\nA vulnerabilidade apresenta pontuação CVSS v3 de 9.8 e pode permitir que um invasor remoto não autenticado cause corrupção de memória, negação de serviço ou potencial execução de código arbitrário em infraestruturas críticas."
por_que_importa: "O equipamento afetado é amplamente utilizado em setores de infraestrutura crítica, como energia e manufatura avançada em todo o mundo. A Siemens está preparando correções e recomenda mitigações imediatas para proteger redes industriais."
fonte_nome: "CISA Advisories"
fonte_url: "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11"
fonte_hash: "88270f0824c67fde"
tags:
  - "siemens"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "linux"
  - "infraestrutura"
destaque: false
---
