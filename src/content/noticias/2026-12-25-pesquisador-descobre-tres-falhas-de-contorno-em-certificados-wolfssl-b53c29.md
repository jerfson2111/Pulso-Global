---
titulo: "Pesquisador descobre três falhas de contorno em certificados wolfSSL"
subtitulo: "As vulnerabilidades na biblioteca TLS permitiam burlar a autenticação por certificado de cliente e já foram corrigidas."
editoria: "ciberseguranca"
impacto: "alto"
data_publicacao: "2026-12-25T09:15:38.000Z"
tempo_leitura: 2
resumo_curto: "Um pesquisador de segurança revelou três formas de contornar a autenticação de certificado de cliente na biblioteca wolfSSL. As falhas foram corrigidas pelos desenvolvedores, mas não receberam identificadores CVE."
pontos_chave:
  - "Três métodos de contorno descobertos na biblioteca TLS wolfSSL"
  - "Falhas permitiam ultrapassar a autenticação por certificado de cliente"
  - "Correções já foram aplicadas sem a necessidade de códigos CVE"
o_que_aconteceu: "O pesquisador de segurança Abhinav Agarwal divulgou três falhas na biblioteca TLS wolfSSL, amplamente utilizada por servidores e dispositivos embarcados. Em um dos cenários relatados, um servidor Nginx que rejeitava inicialmente o certificado de um cliente acabava aceitando a requisição seguinte devido a alterações nas autoridades certificadoras confiadas após a primeira falha.\n\nAs vulnerabilidades permitiam que agentes burlassem a autenticação de certificado de cliente. A equipe responsável implementou as devidas correções para mitigar os vetores de exploração identificados, embora o caso não tenha recebido números CVE para rastreamento."
por_que_importa: "A biblioteca wolfSSL é um componente crítico de criptografia e segurança em sistemas embarcados e servidores de rede. Falhas que comprometem a autenticação baseada em certificados abrem margem para acessos não autorizados se os ambientes afetados não forem atualizados."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html"
fonte_hash: "b53c2986a4bf29d6"
tags:
  - "wolfssl"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "tls"
destaque: false
---
