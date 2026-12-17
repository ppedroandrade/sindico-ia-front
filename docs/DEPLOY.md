# Publicação do portal

1. Confirmar lint, tipos, Vitest, build e auditoria no commit exato. Revisar alertas altos mesmo quando o bloqueio da CI está definido como crítico. Confirmar que a API já atende o contrato. O deploy por push na main é independente da CI.
2. Para reproduzir a imagem, executar `docker build -t sindico-front:local .` na raiz. Usar uma rede Docker onde o nome back resolva a API na porta 3002. O Dockerfile fixa NEXT_PUBLIC_API_URL=/api e BACKEND_URL=http://back:3002 durante o build. Alterações nesses valores requerem nova imagem.
3. O workflow .github/workflows/deploy.yml publica no ECR, conecta por SSH e atualiza o serviço front em ~/sindico na EC2. O arquivo Compose é externo. Registrar o digest em uso antes de publicar. Não alterar segredos ou expor a API ao navegador para corrigir problemas de DNS interno.
4. Na EC2, verificar `curl -fsS http://localhost:3000/api | grep -Fx "Server On"` e `curl -fsS -o /dev/null http://localhost:3000/login`. Validar login, redirecionamento, recarga de uma rota privada, notificações e logout no ambiente de homologação.
5. Se a nova versão falhar, interromper novas publicações. Referenciar o digest anterior no Compose e recriar somente front. Confirmar compatibilidade com a API atual e repetir os testes. A tag latest pode já apontar para outra imagem.

Para uso comercial, planejar domínio, HTTPS, proxy com suporte a SSE, política de sessão e monitoramento. O [repositório da API](https://github.com/ppedroandrade/sindico-ia-back) mantém o roteiro de infraestrutura em docs/aws-ec2-deploy.md.
