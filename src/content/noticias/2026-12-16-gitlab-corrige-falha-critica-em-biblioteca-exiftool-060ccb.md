---
titulo: "GitLab corrige falha crítica em biblioteca ExifTool"
subtitulo: "Atualizações de segurança para as edições CE e EE corrigem vulnerabilidade que permitia execução de código arbitrário via Perl."
editoria: "ciberseguranca"
impacto: "urgente"
data_publicacao: "2026-12-16T11:24:34.000Z"
tempo_leitura: 2
resumo_curto: "O GitLab lançou atualizações de segurança para corrigir uma falha crítica na biblioteca Image::ExifTool. A vulnerabilidade, rastreada como CVE-2026-151084, permitia a execução de código Perl arbitrário por meio de imagens manipuladas."
pontos_chave:
  - "Falha afeta as versões do Image::ExifTool de 13.20 até 13.68 para Perl."
  - "Vulnerabilidade classificada sob o identificador CVE-2026-151084."
  - "GitLab disponibilizou patches de segurança para as edições CE e EE."
o_que_aconteceu: "O GitLab liberou correções de segurança para resolver uma vulnerabilidade crítica presente na biblioteca Image::ExifTool. O problema, identificado pelo código CVE-2026-151084, afeta versões específicas voltadas para Perl e pode ser explorado por invasores para executar código malicioso por meio de arquivos de imagem preparados.\n\nA falha representa um risco operacional severo para ambientes que utilizam as plataformas Community Edition (CE) e Enterprise Edition (EE) do GitLab. Os desenvolvedores recomendaram a aplicação imediata das atualizações disponibilizadas para mitigar potenciais explorações."
por_que_importa: "Vulnerabilidades em bibliotecas de processamento de mídia e metadados são frequentemente exploradas para invasões corporativas e comprometimento de servidores. A rápida resposta do GitLab visa blindar infraestruturas críticas contra ataques baseados em execução remota de código."
fonte_nome: "The Hacker News"
fonte_url: "https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html"
fonte_hash: "060ccb7239dabcea"
tags:
  - "gitlab"
  - "ciberseguranca"
  - "vulnerabilidade"
  - "exiftool"
destaque: false
---
