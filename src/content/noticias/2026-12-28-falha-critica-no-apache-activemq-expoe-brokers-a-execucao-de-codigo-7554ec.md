---
titulo: "Falha crítica no Apache ActiveMQ expõe brokers a execução de código"
subtitulo: "Vulnerabilidade permite acesso não autenticado em instalações com conectores WebSocket ativos."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-28T04:16:20.000Z"
tempo_leitura: 2
resumo_curto: "Uma falha crítica no message broker Apache ActiveMQ Classic permite que atacantes executem códigos sem necessidade de login. A brecha afeta servidores que mantêm conectores WebSocket habilitados."
pontos_chave:
  - "Falha afeta o Apache ActiveMQ Classic com WebSockets"
  - "Permite execução remota de código sem autenticação"
  - "Correções já foram disponibilizadas nas versões recentes"
o_que_aconteceu: "Uma vulnerabilidade crítica foi descoberta no Apache ActiveMQ Classic, permitindo que invasores executem códigos sem realizar login em qualquer instalação que mantenha um conector WebSocket ativado e acessível. A falha levou à divulgação de correções nas versões 5.19.13 e 6.4.1 pela Apache.\n\nA organização também emitiu alertas paralelos para pacotes de provedores do Apache Airflow. A descoberta reforça a necessidade de atualização imediata dos sistemas afetados para mitigar riscos de invasão."
por_que_importa: "Ferramentas de mensageria como o ActiveMQ compõem a infraestrutura central de comunicação de diversas empresas. Vulnerabilidades sem autenticação nesses ambientes representam portas de entrada críticas para ataques cibernéticos em larga escala."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html"
fonte_hash: "7554ecbe47e372d1"
tags:
  - "ciberseguranca"
  - "apache"
  - "vulnerabilidade"
  - "websocket"
destaque: false
---
