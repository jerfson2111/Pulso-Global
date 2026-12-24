---
titulo: "Microsoft emite alerta sobre falha não corrigida no protocolo SMB"
subtitulo: "Vulnerabilidade em Windows 11 e Windows Server afeta a assinatura SMB e permite manipulação de tráfego."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-24T06:32:03.000Z"
tempo_leitura: 3
resumo_curto: "A Microsoft alertou sobre uma falha de segurança não corrigida na assinatura SMB que afeta o Windows 11 e o Windows Server. A vulnerabilidade permite que invasores interceptem sessões e manipulem arquivos sem necessidade de credenciais."
pontos_chave:
  - "Falha afeta Windows 11 e Windows Server"
  - "Vulnerabilidade compromete a assinatura SMB baseada em AES-GMAC"
  - "Invasores podem ler, alterar ou excluir arquivos de usuários"
o_que_aconteceu: "A Microsoft emitiu um aviso oficial detalhando uma falha de segurança ainda sem correção presente no mecanismo de assinatura SMB do Windows 11 e do Windows Server. O recurso foi projetado para impedir a adulteração de tráfego de compartilhamento de arquivos durante o trânsito.\n\nSegundo o alerta, um atacante capaz de interceptar uma sessão assinada com o algoritmo AES-GMAC consegue forjar o tráfego e obter acesso para ler, modificar ou deletar qualquer arquivo acessível pelo usuário logado, mesmo sem possuir uma conta própria no servidor afetado."
por_que_importa: "O protocolo SMB é amplamente utilizado em redes corporativas para compartilhamento de arquivos e impressoras. Falhas que comprometem a integridade das sessões representam riscos severos para a segurança de infraestruturas críticas e ambientes empresariais."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html"
fonte_hash: "1d81e82624abee63"
tags:
  - "microsoft"
  - "windows"
  - "ciberseguranca"
  - "vulnerabilidade"
destaque: false
---
