# Primeira sessão e homologação

Use uma base fictícia. Abra janelas independentes para não compartilhar o armazenamento de sessão entre perfis.

| Perfil | Cenário | Resultado esperado |
| --- | --- | --- |
| Administrador | Abrir Configurações, Usuários, Estrutura e Áreas comuns. Cadastrar morador sem CPF e revisar a unidade. | Cadastro confirmado. Vincular em Estrutura → Moradores e conferir a lista de encomendas. |
| Morador | Abrir Reservas sem login e entrar. Selecionar área, horário e convidados. | Retorno à página. Excesso de capacidade é sinalizado. Solicitação válida aparece como pendente. |
| Administrador | Alterar a data, confirmar a reserva e conferir o horário local. | Data e horários permanecem coerentes. Só uma reserva ativa por área e dia. |
| Limpeza | Conferir a agenda e registrar os itens após o uso. | Conferência refletida no registro sem revelar CPF do morador. |
| Administrador | Criar cobrança fictícia e conferir o saldo após baixa. | Totais e inadimplência refletem a mudança. Só a administração registra o recebimento. Exportar o resumo CSV em Relatórios. |
| Morador | Conferir as próprias cobranças e abrir o atendimento. | Nenhuma cobrança de terceiros. A administração recebe a mensagem. |
| Todos | Encerrar sessão e abrir uma rota privada. | Novo login necessário. Falha temporária na verificação permite tentar de novo. |

Registrar navegador, horário, perfil, página e mensagem de erro. Use identificadores fictícios em evidências. Nunca cole token, senha ou documento em chamados. O plano de suporte, LGPD e ativação fica em docs/GO-TO-MARKET.md no backend.
