---
titulo: "Chave vazada do Adoptium assina listagem maliciosa no Temurin 17"
subtitulo: "Conta de bot redirecionou link de download para hospedeiro externo por quatro minutos usando assinaturas válidas."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-25T06:09:38.000Z"
tempo_leitura: 3
resumo_curto: "Uma chave de assinatura comprometida do Eclipse Adoptium foi utilizada para alterar temporariamente o link de download do Java Temurin 17. O incidente durou poucos minutos, mas levantou alertas sobre a integridade de repositórios de software."
pontos_chave:
  - "Chave de assinatura do Adoptium foi vazada e explorada"
  - "Link de download do Eclipse Temurin 17 foi alterado por minutos"
  - "Listagem falsa continha assinaturas válidas da plataforma"
o_que_aconteceu: "Uma conta de bot vinculada ao Eclipse Adoptium alterou o link de download da versão Linux do popular kit de desenvolvimento Java, Eclipse Temurin 17, apontando o arquivo para um servidor externo. O desvio durou pouco mais de quatro minutos.\n\nInvestigadores de segurança descobriram que a listagem modificada trazia assinaturas digitais válidas que passavam pelas verificações de segurança do projeto, ocorrendo poucas horas após o vazamento da chave de assinatura e credenciais de integração contínua."
por_que_importa: "O incidente expõe fragilidades críticas na cadeia de suprimentos de software livre, especialmente em ferramentas amplamente utilizadas por desenvolvedores em todo o mundo. A capacidade de burlar verificações usando chaves legítimas reforça a urgência de auditorias rigorosas em sistemas de automação."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html"
fonte_hash: "7817774d5d0affaa"
tags:
  - "cibersegurança"
  - "vazamento"
  - "java"
  - "desenvolvimento"
  - "cadeia de suprimentos"
destaque: false
---
