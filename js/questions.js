const DEFAULT_SCENARIOS = [
  {
    "id": 1,
    "title": "Senha expirada no e-mail corporativo",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Senha expirada no e-mail corporativo. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Apenas um usuário afetado",
      "Erro típico de credencial vencida",
      "Procedimento remoto já documentado"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Senha expirada no e-mail corporativo",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 2,
    "title": "Usuário bloqueado no Active Directory",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Usuário bloqueado no Active Directory. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Conta individual bloqueada",
      "Pode ocorrer após tentativas inválidas",
      "Sem impacto coletivo"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Usuário bloqueado no Active Directory",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 3,
    "title": "Dúvida de acesso ao sistema interno",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Dúvida de acesso ao sistema interno. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Não existe falha técnica confirmada",
      "Usuário precisa de orientação funcional",
      "Atendimento por instrução resolve"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Dúvida de acesso ao sistema interno",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 4,
    "title": "Erro simples de login em sistema",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Erro simples de login em sistema. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Sintoma restrito a um usuário",
      "Pode ser erro de preenchimento",
      "Validação remota tende a resolver"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Erro simples de login em sistema",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 5,
    "title": "Impressora offline por fila travada",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Impressora offline por fila travada. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Equipamento aparece instalado",
      "Há fila de impressão pendente",
      "Primeira tentativa pode ser remota"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Impressora offline por fila travada",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 6,
    "title": "Mapeamento de rede perdido",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Mapeamento de rede perdido. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Atalho de unidade sumiu",
      "Conectividade básica ainda existe",
      "Refazer mapeamento costuma resolver"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Mapeamento de rede perdido",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 7,
    "title": "Outlook não abre após atualização",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Outlook não abre após atualização. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Falha local em um único perfil",
      "Pode haver corrupção de perfil",
      "Existe roteiro técnico conhecido"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Outlook não abre após atualização",
      "N1",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 8,
    "title": "Erro causado por cache do navegador",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Erro causado por cache do navegador. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Página antiga continua aparecendo",
      "Teste em aba anônima ajuda",
      "Problema local de navegador"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Erro causado por cache do navegador",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 9,
    "title": "Solicitação de acesso padrão",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Solicitação de acesso padrão. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "É uma requisição e não incidente",
      "Existe fluxo de catálogo/aprovação",
      "Sem necessidade de visita técnica"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Solicitação de acesso padrão",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 10,
    "title": "Configuração de assinatura de e-mail",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Configuração de assinatura de e-mail. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Ajuste simples e individual",
      "Não há indisponibilidade sistêmica",
      "Orientação assistida resolve"
    ],
    "correctLevel": "N1",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Configuração de assinatura de e-mail",
      "N1",
      "Fácil"
    ],
    "reason": "Este cenário pertence ao nível N1.",
    "score": 10
  },
  {
    "id": 11,
    "title": "Computador não liga na unidade",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Computador não liga na unidade. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Usuário já testou energia básica",
      "Equipamento não responde fisicamente",
      "Exige verificação no local"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Computador não liga na unidade",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 12,
    "title": "Monitor sem imagem após reinício",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Monitor sem imagem após reinício. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Computador liga mas tela apagada",
      "Cabos visíveis já foram conferidos",
      "Pode exigir troca ou teste físico"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Monitor sem imagem após reinício",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 13,
    "title": "Teclado e mouse pararam simultaneamente",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Teclado e mouse pararam simultaneamente. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Periféricos não respondem localmente",
      "Pode haver falha de porta USB",
      "Teste físico em outra porta é necessário"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Teclado e mouse pararam simultaneamente",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 14,
    "title": "Impressora com papel atolado internamente",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Impressora com papel atolado internamente. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Atolamento físico confirmado",
      "Risco de dano se insistir",
      "Intervenção local é mais segura"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Impressora com papel atolado internamente",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 15,
    "title": "Troca de equipamento de usuário",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Troca de equipamento de usuário. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Existe movimentação de ativo",
      "Requer preparação física da estação",
      "Depende de presença técnica"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Troca de equipamento de usuário",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 16,
    "title": "Instalação de nova estação de trabalho",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Instalação de nova estação de trabalho. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Novo posto precisa ser montado",
      "Há configuração física e testes locais",
      "Demanda suporte presencial"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Instalação de nova estação de trabalho",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 17,
    "title": "Problema em cabo de rede da mesa",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Problema em cabo de rede da mesa. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Conexão cai ao mover o cabo",
      "Falha parece física e localizada",
      "Inspeção do ponto de rede é necessária"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Problema em cabo de rede da mesa",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 18,
    "title": "Notebook com bateria defeituosa",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Notebook com bateria defeituosa. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Sem autonomia fora da tomada",
      "Possível desgaste ou peça com defeito",
      "Demanda análise física do equipamento"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Notebook com bateria defeituosa",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 19,
    "title": "Equipamento superaquecendo",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Equipamento superaquecendo. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Ruído alto e desligamentos aleatórios",
      "Pode haver falha de ventilação",
      "Necessita checagem presencial"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Equipamento superaquecendo",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 20,
    "title": "Wi‑Fi local não conecta em uma sala",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Wi‑Fi local não conecta em uma sala. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Falha limitada a uma área específica",
      "Outras áreas seguem operando",
      "Pode ser cobertura ou AP local"
    ],
    "correctLevel": "N2",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Wi‑Fi local não conecta em uma sala",
      "N2",
      "Médio"
    ],
    "reason": "Este cenário pertence ao nível N2.",
    "score": 15
  },
  {
    "id": 21,
    "title": "Servidor principal desligado",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Servidor principal desligado. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Vários usuários afetados ao mesmo tempo",
      "Monitoramento aponta falha em servidor",
      "Serviço crítico indisponível"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Servidor principal desligado",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 22,
    "title": "Banco de dados indisponível",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Banco de dados indisponível. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Múltiplos sistemas falham em conjunto",
      "Erro de conexão aparece em massa",
      "Exige especialista de banco"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Banco de dados indisponível",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 23,
    "title": "Sistema corporativo fora do ar para todos",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Sistema corporativo fora do ar para todos. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Relatos de várias unidades",
      "Não é problema individual",
      "Há característica de incidente maior"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Sistema corporativo fora do ar para todos",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 24,
    "title": "Falha em firewall da unidade central",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Falha em firewall da unidade central. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Serviços de rede ficaram instáveis",
      "Equipamento de borda em alerta",
      "Caso típico de infraestrutura crítica"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Falha em firewall da unidade central",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 25,
    "title": "Queda geral de rede entre unidades",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Queda geral de rede entre unidades. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Mais de uma localidade sem conectividade",
      "Possível falha em links ou backbone",
      "Escopo ultrapassa suporte local"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Queda geral de rede entre unidades",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 26,
    "title": "Lentidão sistêmica generalizada",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Lentidão sistêmica generalizada. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Mais de um sistema apresenta demora",
      "Afeta diferentes áreas ao mesmo tempo",
      "Pode envolver capacidade de infraestrutura"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Lentidão sistêmica generalizada",
      "N3",
      "Difícil"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 27,
    "title": "Problema no Active Directory afetando autenticação",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Problema no Active Directory afetando autenticação. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Usuários de vários setores não autenticam",
      "Falha central de identidade",
      "Necessita administração especializada"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Problema no Active Directory afetando autenticação",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 28,
    "title": "Serviço crítico não inicia após reinício",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Serviço crítico não inicia após reinício. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Aplicação essencial não sobe",
      "Logs técnicos são necessários",
      "Dependências do ambiente podem estar falhando"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Serviço crítico não inicia após reinício",
      "N3",
      "Difícil"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 29,
    "title": "Falha em backup corporativo",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Falha em backup corporativo. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Rotina automática falhou em servidores",
      "Risco operacional elevado",
      "Exige análise técnica especializada"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": false,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Falha em backup corporativo",
      "N3",
      "Difícil"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  },
  {
    "id": 30,
    "title": "Incidente de segurança com possível comprometimento",
    "user": "Usuário fictício",
    "channel": "Portal",
    "description": "Incidente de segurança com possível comprometimento. Analise impacto, necessidade de presença física e criticidade para definir o nível correto.",
    "clues": [
      "Comportamento suspeito detectado",
      "Há risco de credenciais comprometidas",
      "Resposta deve ser conduzida por especialistas"
    ],
    "correctLevel": "N3",
    "resolutionType": "Fluxo padrão",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Registrar chamado",
      "Diagnosticar cenário",
      "Resolver ou escalar corretamente"
    ],
    "examples": [
      "Incidente de segurança com possível comprometimento",
      "N3",
      "Crítico"
    ],
    "reason": "Este cenário pertence ao nível N3.",
    "score": 20
  }
];