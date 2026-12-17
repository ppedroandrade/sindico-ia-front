# Síndico IA • Portal

Next.js 15, React 19 e Tailwind. Os perfis administrador, morador e limpeza compartilham o portal. A autorização pertence à [API NestJS](https://github.com/ppedroandrade/sindico-ia-back).

## Demonstração

Com os clones lado a lado e Node.js 22, execute `node ../sindico-ia-back/demo/start.mjs` a partir deste diretório. Veja [o guia do backend](https://github.com/ppedroandrade/sindico-ia-back/blob/melhorias/piloto-sindico-ia/README.md). A página pública fica em /, a entrada em /login e o painel do síndico em /painel. Em .env.local, NEXT_PUBLIC_WHATSAPP recebe o telefone comercial com DDI e DDD, só dígitos. Sem ele, o tour passa a ser a chamada principal. O número configurado fica público no HTML.

## Ambiente local

Prepare a API com PostgreSQL conforme o README do backend. Com Node.js 22 e npm, na raiz deste clone, execute em um segundo terminal.

```bash
test -f .env.local || cp .env.example .env.local
npm ci
npm run dev
```

Abra [localhost:3000/login](http://localhost:3000/login). Em desenvolvimento, use as contas impressas pelo seed do backend. Acesse o [roteiro de homologação](docs/ONBOARDING.md).

| Variável | Uso |
| --- | --- |
| NEXT_PUBLIC_API_URL | Endereço público usado pelo navegador. O exemplo local aponta para http://localhost:3002. O Docker usa /api. |
| BACKEND_URL | Destino do rewrite do Next. Use http://localhost:3002 no host ou http://back:3002 na rede Docker. |

Nunca coloque segredos em NEXT_PUBLIC_*. Para testar o proxy local, configure NEXT_PUBLIC_API_URL=/api e reinicie o servidor. Revise o CORS da API se usar portas diferentes.

## Validações

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=critical
```

O build usa fontes do Google e requer rede. O resultado de produção é standalone. Para a imagem e reversão, veja [deploy](docs/DEPLOY.md). A CI e o Docker usam package-lock.json. O pnpm-lock.yaml é legado. Na próxima atualização do Next, revalidar o override de PostCSS.

O atendimento é humano. Apenas o administrador pode confirmar recebimentos após conferir o extrato. Consulte o [roadmap](ROADMAP.md) antes de oferecer novas integrações.
