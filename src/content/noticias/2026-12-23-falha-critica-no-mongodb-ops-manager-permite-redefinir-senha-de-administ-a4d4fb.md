---
titulo: "Falha crítica no MongoDB Ops Manager permite redefinir senha de administradores"
subtitulo: "Vulnerabilidade descoberta permite que invasores sem autenticação alterem senhas de usuários locais, incluindo contas privilegiadas."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-23T16:09:00.000Z"
tempo_leitura: 3
resumo_curto: "Uma falha crítica no MongoDB Ops Manager possibilita que invasores sem login redefinam senhas de contas locais. O problema afeta instalações que permitem o registro autônomo de novos usuários por padrão."
pontos_chave:
  - "Falha rastreada como CVE-2026-155101"
  - "Atinge o privilégio máximo do Global Owner"
  - "Instalações padrão correm maior risco"
o_que_aconteceu: "Pesquisadores e a própria empresa divulgaram uma vulnerabilidade grave no MongoDB Ops Manager, catalogada sob o identificador CVE-2026-155101. A falha permite que um invasor não autenticado defina a senha de qualquer usuário local do sistema, incluindo o Global Owner, que representa a conta com mais privilégios no painel de gerenciamento.\n\nA vulnerabilidade impacta diretamente as instalações que mantêm habilitada a configuração padrão de autorregistro de novos usuários. A empresa revelou os detalhes técnicos do problema e alertou administradores sobre a necessidade urgente de revisão e correção."
por_que_importa: "O MongoDB Ops Manager é amplamente utilizado por empresas para gerenciar infraestruturas de dados críticas. A capacidade de um invasor obter acesso irrestrito ao nível de proprietário global sem credenciais prévias representa um risco sistêmico severo para a segurança de dados corporativos."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html"
fonte_hash: "a4d4fba3af4d839c"
tags:
  - "mongodb"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "banco de dados"
destaque: false
---
