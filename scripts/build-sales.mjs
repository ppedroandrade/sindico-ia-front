import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const out = join(root, "build", "vendas")
const source = await mkdtemp(join(root, ".sales-"))
try {
  // Lista explícita para excluir portal, rotas da API, sessões e arquivos de ambiente.
  for (const file of [
    "app/page.tsx",
    "app/layout.tsx",
    "app/globals.css",
    "app/home.module.css",
    "app/icon.svg",
    "components/product-tour.tsx",
    "components/showroom.tsx",
    "components/theme-provider.tsx",
    "lib/appointment.ts",
    "public/condominio.webp",
    "tsconfig.json",
    "postcss.config.mjs",
    "package.json",
  ])
    await cp(join(root, file), join(source, file))

  await writeFile(
    join(source, "next.config.mjs"),
    'export default {output:"export",images:{unoptimized:true},outputFileTracingRoot:process.cwd()}\n',
  )
  const envFile = join(root, ".env.local")
  if (existsSync(envFile)) process.loadEnvFile(envFile)
  execFileSync(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "build"], {
    cwd: source,
    stdio: "inherit",
    env: { ...process.env, SALES_ONLY: "true" },
  })
  const html = await readFile(join(source, "out/index.html"), "utf8")
  if (html.includes("/login") || !html.includes("#demonstracao")) throw Error("Revise os acessos da apresentação.")
  if (process.env.NEXT_PUBLIC_WHATSAPP && !html.includes("https://wa.me/"))
    throw Error("Confira o número comercial.")
  await mkdir(out, { recursive: true })
  for (const file of ["index.html", "icon.svg", "condominio.webp", "_next"]) {
    await rm(join(out, file), { force: true, recursive: true })
    await cp(join(source, "out", file), join(out, file), { recursive: true })
  }
  await writeFile(
    join(out, "vercel.json"),
    JSON.stringify({
      headers: [{ source: "/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
    }),
  )
  console.log("Arquivos para revisão em " + out)
} finally {
  await rm(source, { recursive: true, force: true })
}
