---
titulo: "Falha crítica no Cacti permite criação de contas de administrador sem login"
subtitulo: "Vulnerabilidade afeta versões do Cacti configuradas com Nginx e PHP-FPM sob condições específicas de roteamento."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-28T05:46:55.000Z"
tempo_leitura: 3
resumo_curto: "Uma falha crítica na ferramenta de monitoramento Cacti permite que invasores sem credenciais criem contas administrativas permanentes. O problema ocorre em servidores que utilizam Nginx integrados ao PHP-FPM sem verificação prévia de arquivos."
pontos_chave:
  - "Afeta versões do Cacti de 1.2.0 até 1.2.31."
  - "Falha de segurança exige configurações específicas de Nginx."
  - "Alerta foi publicado no GitHub oficial do projeto."
o_que_aconteceu: "Uma vulnerabilidade crítica descoberta na ferramenta de monitoramento de rede Cacti permite que indivíduos sem autenticação criem uma conta de administrador permanente no sistema. O bypass de segurança funciona exclusivamente em ambientes onde o servidor web Nginx repassa requisições ao PHP-FPM sem validar se o arquivo solicitado realmente existe.\n\nO alerta de segurança foi divulgado no GitHub oficial do projeto Cacti. As versões identificadas como afetadas variam da 1.2.0 até a 1.2.31, exigindo atenção imediata dos administradores de redes para a aplicação de correções e mitigação do risco de invasão."
por_que_importa: "Ferramentas de monitoramento de rede como o Cacti possuem privilégios elevados e visibilidade profunda sobre infraestruturas corporativas. A exploração bem-sucedida dessa falha concede acesso administrativo total a atacantes, comprometendo a integridade de redes inteiras sem a necessidade de credenciais prévias."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html"
fonte_hash: "fe5e5d7699d51489"
tags:
  - "cacti"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "nginx"
destaque: false
---
