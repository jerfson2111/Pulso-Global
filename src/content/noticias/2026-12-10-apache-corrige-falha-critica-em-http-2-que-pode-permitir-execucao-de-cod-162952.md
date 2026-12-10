---
titulo: "Apache corrige falha crítica em HTTP/2 que pode permitir execução de código"
subtitulo: "Atualização de segurança endereça vulnerabilidade no módulo HTTP/2 do servidor que afeta instalações com consultas reversas de DNS ativas."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-10T07:27:01.000Z"
tempo_leitura: 3
resumo_curto: "A Apache Software Foundation lançou a versão 2.4.72 para corrigir uma falha crítica em seu servidor HTTP. A vulnerabilidade afeta o módulo HTTP/2 e pode permitir corrupção de memória e execução remota de código."
pontos_chave:
  - "Falha afeta o módulo HTTP/2 do servidor Apache"
  - "Vulnerabilidade pode levar a travamentos e execução de código"
  - "Correção está disponível na versão 2.4.72 lançada recentemente"
o_que_aconteceu: "A Apache Software Foundation liberou uma atualização de segurança para corrigir uma falha crítica identificada no módulo HTTP/2 do Servidor HTTP Apache. A vulnerabilidade permite que um atacante remoto corrompa a memória do sistema, cause o travamento de processos filhos e, potencialmente, execute códigos maliciosos no servidor.\n\nO problema atinge especificamente servidores que mantêm o protocolo HTTP/2 ativado e que realizam consultas reversas de DNS no endereço do cliente. A organização disponibilizou a versão 2.4.72 para neutralizar o risco e recomendou a aplicação imediata do patch pelos administradores de sistemas."
por_que_importa: "O servidor HTTP Apache é amplamente utilizado na infraestrutura da internet global, o que torna vulnerabilidades em seus módulos centrais alvos potenciais para ataques cibernéticos generalizados. A correção rápida impede que agentes maliciosos explorem a falha para assumir o controle de servidores corporativos e de missão crítica."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html"
fonte_hash: "162952dfcef95f7a"
tags:
  - "ciberseguranca"
  - "apache"
  - "vulnerabilidade"
  - "servidor"
  - "atualizacao"
destaque: false
---
