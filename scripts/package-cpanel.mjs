// Builds the cPanel upload: a self-contained Next.js server with only the
// node_modules it actually needs (~1.2k files instead of ~10k+ from npm install).
//
//   npm run package:cpanel
//
// Output:
//   deploy/limas-abayas/          the app folder, as it will sit on the server
//   deploy/limas-abayas-cpanel.zip  upload this to the Node.js app root and unzip
//
// Run `npm run build` first (the package script does both).

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const standalone = path.join(root, '.next', 'standalone')
const out = path.join(root, 'deploy')
const app = path.join(out, 'limas-abayas')
const zip = path.join(out, 'limas-abayas-cpanel.zip')

if (!fs.existsSync(path.join(standalone, 'server.js'))) {
  console.error('No .next/standalone/server.js — run `npm run build` first.')
  process.exit(1)
}

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(app, { recursive: true })

// 1. The traced server + its minimal node_modules
fs.cpSync(standalone, app, { recursive: true })
// 2. Static assets the standalone server expects beside it
fs.cpSync(path.join(root, '.next', 'static'), path.join(app, '.next', 'static'), { recursive: true })
fs.cpSync(path.join(root, 'public'), path.join(app, 'public'), { recursive: true })

// 3. A package.json with no dependencies: everything needed is already in
//    node_modules, so an accidental "Run NPM Install" in cPanel installs nothing.
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
fs.writeFileSync(
  path.join(app, 'package.json'),
  JSON.stringify(
    {
      name: 'limas-abayas',
      version: pkg.version,
      private: true,
      scripts: { start: 'node app.js' },
      engines: { node: '>=20.9.0' },
    },
    null,
    2
  ) + '\n'
)

// 4. app.js: cPanel's default "Application startup file".
fs.writeFileSync(
  path.join(app, 'app.js'),
  `// cPanel / Phusion Passenger entry point. Passenger supplies the port.
process.env.NODE_ENV = 'production'
// Some hosts export HOSTNAME as the machine name, which the Next server would
// try to bind to. Listen on all interfaces instead; Passenger proxies to it.
process.env.HOSTNAME = '0.0.0.0'
require('./server.js')
`
)

// Count files (inodes) for the record
let files = 0
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    files++
    if (e.isDirectory()) walk(p)
  }
}
walk(app)

// 5. Zip the folder's contents (no wrapping folder) with forward-slash paths.
if (process.platform === 'win32') {
  // Windows' own bsdtar (not Git's GNU tar) writes real .zip files.
  const tar = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe')
  execFileSync(tar, ['-a', '-c', '-f', path.relative(app, zip), '.'], { cwd: app, stdio: 'inherit' })
} else {
  execFileSync('zip', ['-qr', zip, '.'], { cwd: app, stdio: 'inherit' })
}

const mb = (fs.statSync(zip).size / 1024 / 1024).toFixed(1)
console.log(`\n✓ ${path.relative(root, zip)}  (${mb} MB, ${files} files & folders after unzip)`)
