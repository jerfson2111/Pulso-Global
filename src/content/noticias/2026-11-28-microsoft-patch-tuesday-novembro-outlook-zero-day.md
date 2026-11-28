---
titulo: "Microsoft corrige zero-day explorado no Outlook (CVE-2026-124194) em pacote massivo de novembro"
subtitulo: "Brecha de spoofing permite roubar hashes NTLMv2 ao abrir mensagem manipulada; pacote corrige mais de 1.200 vulnerabilidades."
editoria: "ciberseguranca"
impacto: "alto"
data_publicacao: "2026-11-28T09:10:00Z"
tempo_leitura: 3
resumo_curto: "O Patch Tuesday de novembro da Microsoft trouxe correção para um zero-day ativamente explorado no Microsoft Outlook que captura credenciais NTLMv2 sem exibir alertas de segurança."
pontos_chave:
  - "A falha CVE-2026-124194 no Microsoft Outlook foi explorada ativamente antes do lançamento da correção oficial."
  - "Ao abrir um arquivo de mensagem especialmente manipulado, o cliente envia hashes NTLMv2 a servidores controlados pelo invasor sem aviso."
  - "O ciclo de novembro também coincidiu com alertas para falhas críticas em ferramentas de monitoramento como N-able N-central e Cacti."
o_que_aconteceu: "A Microsoft liberou seu pacote de atualizações Patch Tuesday de novembro de 2026 corrigindo 1.235 falhas de segurança, com destaque para a vulnerabilidade zero-day CVE-2026-124194 no Microsoft Outlook. Segundo análises técnicas publicadas pelo setor, a brecha de spoofing já vinha sendo explorada em ataques reais.\n\nO vetor de ataque exige baixa fricção: basta que a vítima abra uma mensagem especialmente preparada para que o sistema exponha hashes NTLMv2, que podem ser posteriormente quebrados offline ou reaproveitados em ataques de movimentação lateral dentro da rede corporativa."
por_que_importa: "Vulnerabilidades no Outlook têm alcance imediato em ambientes corporativos devido à onipresença do cliente de e-mail. Equipes de TI devem priorizar a atualização imediata e bloquear tráfego SMB de saída na borda da rede para neutralizar a coleta de hashes NTLM."
fonte_nome: "BleepingComputer"
fonte_url: "https://www.bleepingcomputer.com/news/microsoft/"
fonte_hash: "234bea05e2ff0ece"
tags:
  - "microsoft"
  - "outlook"
  - "zero-day"
  - "patch tuesday"
  - "ciberseguranca"
destaque: false
---
