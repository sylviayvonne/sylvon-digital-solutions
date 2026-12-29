#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Builds a static copy of the site that runs in XAMPP's htdocs.
// Usage: node scripts/build-xampp.mjs [folder-name]   (default: sylvon)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const folder = (process.argv[2] || 'sylvon').replace(/^\/+|\/+$/g, '') || 'sylvon'
const basePath = `/${folder}`

const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next')
if (!existsSync(nextBin)) {
  console.error('Next.js is not installed yet. Run "pnpm install" first.')
  process.exit(1)
}

console.log(`\nBuilding static site for http://localhost${basePath}/\n`)

const buildEnv = {
  ...process.env,
  XAMPP_EXPORT: '1',
  NEXT_PUBLIC_XAMPP_EXPORT: '1',
  NEXT_PUBLIC_BASE_PATH: basePath,
  NEXT_PUBLIC_CONTACT_ENDPOINT: 'contact.php',
  NEXT_TELEMETRY_DISABLED: '1',
}
// The sandbox preview adapter rewrites image settings and only applies to the v0 preview.
delete buildEnv.NEXT_ADAPTER_PATH

const result = spawnSync(process.execPath, [nextBin, 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: buildEnv,
})

if (result.status !== 0) {
  console.error('\nThe static build failed. Fix the error above and run it again.')
  process.exit(result.status ?? 1)
}

// With output: 'export' Next writes the static site to out/, or to distDir when a custom distDir is set.
const outDir = existsSync(path.join(root, 'out'))
  ? path.join(root, 'out')
  : path.join(root, '.next-xampp')
const readyDir = path.join(root, 'xampp-ready')
const targetDir = path.join(readyDir, folder)

rmSync(targetDir, { recursive: true, force: true })
mkdirSync(targetDir, { recursive: true })
cpSync(outDir, targetDir, { recursive: true })
cpSync(path.join(root, 'xampp', 'contact.php'), path.join(targetDir, 'contact.php'))
cpSync(path.join(root, 'xampp', 'leads'), path.join(targetDir, 'leads'), { recursive: true })

console.log(`
Done. The folder to copy into XAMPP is:

  ${targetDir}

1. Copy that whole folder into your XAMPP htdocs directory, e.g.
   C:\\xampp\\htdocs\\${folder}
2. In the XAMPP Control Panel, start Apache and MySQL.
3. Open http://localhost${basePath}/
`)
