---
titulo: "Pesquisadores exploram quatro falhas no gVisor para escapar de sandbox"
subtitulo: "Vulnerabilidades permitiram que contêineres maliciosos executassem código com privilégios de root na máquina hospedeira."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-09T12:40:00.000Z"
tempo_leitura: 3
resumo_curto: "Especialistas da plataforma Xint encadearam quatro vulnerabilidades no gVisor do Google para escapar de sandboxes e obter acesso root. As falhas ocorriam na configuração padrão e exigiram correções urgentes por parte dos operadores."
pontos_chave:
  - "Quatro vulnerabilidades encadeadas afetaram o ambiente de isolamento gVisor do Google."
  - "A falha permitia escapar de contêineres e executar comandos como root na máquina hospedeira."
  - "Correções definitivas foram disponibilizadas após a descoberta conduzida por pesquisadores da Xint."
o_que_aconteceu: "Pesquisadores da plataforma de descoberta de vulnerabilidades Xint revelaram que conseguiram encadear quatro falhas diferentes presentes no gVisor, o sandbox de código aberto criado pelo Google. A brecha permitia que imagens de contêineres maliciosos escapassem do ambiente isolado.\n\nCom a exploração bem-sucedida, o código não autorizado conseguia ser executado diretamente como root na máquina hospedeira, mesmo utilizando a configuração padrão da ferramenta. A última correção de segurança necessária foi distribuída recentemente aos operadores."
por_que_importa: "O gVisor é amplamente utilizado por empresas para executar códigos não confiáveis com segurança por meio de virtualização leve. O comprometimento desse tipo de barreira representa um risco severo para ambientes corporativos e em nuvem."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html"
fonte_hash: "e0e092095812203b"
tags:
  - "ciberseguranca"
  - "google"
  - "vulnerabilidade"
  - "nuvem"
destaque: false
---
