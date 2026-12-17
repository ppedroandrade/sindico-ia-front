# Próximas entregas do portal

A sequência acompanha o [backend](https://github.com/ppedroandrade/sindico-ia-back). Interfaces ainda sem implementação, rotas, provedores ou telas ativas.

| Ordem | Mudança | Aceite |
| --- | --- | --- |
| 1 | Validar perfil que confirma pagamentos e separar ambiente de demonstração. Remover Pix fictício do piloto, condicionar ações à política da API e validar vencimentos no fuso do prédio. | Usuário sem permissão não vê ações de baixa e recebe recusa no servidor. |
| 2 | Migrar a sessão após HTTPS, definir proteção contra CSRF com o backend, tratar renovação e revogação. Criar convite e recuperação com prazo. | Testes de navegador cobrem login, expiração, navegação por teclado e troca de senha. |
| 3 | Homologar onboarding assistido, termos, canal de suporte e visibilidade de cada dado por perfil. Validar dispositivos móveis e conectividade ruim. | Síndico configura unidades, vincula moradores e confirma uma reserva. Nenhum dado da unidade vizinha aparece. |
| 4 | Após isolamento na API, listar [vínculos](lib/tenancy/membership.ts), selecionar o condomínio e renovar o contexto de sessão. | Ao trocar de prédio, descartar estado, cancelar requisições anteriores e reconectar notificações. Testar abas simultâneas. |
| 5 | Depois de validar os planos, mostrar [assinatura](lib/billing/subscription.ts) ao contratante. Abrir checkout autorizado, consultar confirmação no servidor e exibir histórico. | Retorno do checkout sozinho não ativa plano. Incluir cancelamento, falha e reativação. |
| 6 | Exibir [resposta assistida](lib/assistant/reply.ts) com fontes autorizadas e transferência ao atendimento humano. | Origem da resposta explícita, sem exposição de fontes restritas. |

Em paralelo, reduzir o uso de tipos genéricos em componentes de operações, centralizar o contrato HTTP, revisar a frequência de consultas de reservas e padronizar o gerenciador de pacotes em npm. A CI e o Docker já usam npm.
