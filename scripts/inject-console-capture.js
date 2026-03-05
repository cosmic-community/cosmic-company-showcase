const fs = require('fs')
const path = require('path')

const outDir = path.join(process.cwd(), '.next')
const targetFile = path.join(outDir, 'server', 'app', 'index.html')

if (!fs.existsSync(targetFile)) {
  process.exit(0)
}

const scriptTag = '<script src="/dashboard-console-capture.js"></script>'
const html = fs.readFileSync(targetFile, 'utf8')

if (!html.includes(scriptTag)) {
  const updated = html.replace('</head>', `${scriptTag}</head>`)
  fs.writeFileSync(targetFile, updated, 'utf8')
}