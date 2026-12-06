// Export the deck as static images for venues that won't run HTML (AGU26):
// one 1920x1080 screenshot per slide and click step, packed into a PPTX
// (with speaker notes) and a PDF. Live iframes are captured as they look now.
//
// Starts its own Slidev server for the export version of the deck (slides marked
// `only: export`, see setup/preparser.ts) on port 3031, so `pnpm dev` can keep running.
import { spawn } from 'node:child_process'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright-chromium'
import pptxgen from 'pptxgenjs'

const BASE = 'http://localhost:3031'
const server = spawn('node_modules/.bin/slidev', ['--open=false', '--port', '3031'], {
  env: { ...process.env, SLIDEV_TARGET: 'export' },
  stdio: 'ignore',
})
process.on('exit', () => server.kill())
for (let i = 0; ; i++) {
  if (await fetch(BASE).then(r => r.ok, () => false)) break
  if (i === 60) throw new Error(`export server didn't start at ${BASE}`)
  await new Promise(r => setTimeout(r, 1000))
}

const OUT = 'dist/agu26'
const IFRAME_WAIT = 10_000 // first view of a slide: let embeds load
const CLICK_WAIT = 3_500 // after each click: covers the deck's staggered animations

await rm(OUT, { recursive: true, force: true })
await mkdir(`${OUT}/png`, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, colorScheme: 'dark' })

await page.goto(`${BASE}/1`, { waitUntil: 'load' })
await page.waitForFunction(() => window.__slidev__?.nav.total > 0)
const total = await page.evaluate(() => window.__slidev__.nav.total)

const frames = [] // { file, note }
for (let no = 1; no <= total; no++) {
  await page.goto(`${BASE}/${no}`, { waitUntil: 'load' })
  await page.waitForFunction(n => window.__slidev__?.nav.currentSlideNo === n, no)
  await page.waitForTimeout(IFRAME_WAIT)
  const { clicks, note } = await page.evaluate(() => {
    const nav = window.__slidev__.nav
    return { clicks: nav.clicksTotal, note: nav.currentSlideRoute.meta.slide.note ?? '' }
  })
  for (let k = 0; k <= clicks; k++) {
    if (k > 0) {
      await page.evaluate(() => window.__slidev__.nav.next())
      await page.waitForTimeout(CLICK_WAIT)
    }
    const file = `${OUT}/png/${String(no).padStart(2, '0')}-${k}.png`
    await page.screenshot({ path: file })
    frames.push({ file, note })
    console.log(`slide ${no}/${total} click ${k}/${clicks}`)
  }
}

// PPTX: one full-bleed image per frame, notes carried over.
const pptx = new pptxgen()
pptx.layout = 'LAYOUT_16x9'
for (const { file, note } of frames) {
  const slide = pptx.addSlide()
  slide.addImage({ path: file, x: 0, y: 0, w: '100%', h: '100%' })
  if (note) slide.addNotes(note)
}
await pptx.writeFile({ fileName: `${OUT}/slides.pptx` })

// PDF: print an HTML page of the same images at 1920x1080 per page.
const pdfPage = await browser.newPage()
const imgs = frames.map(f => `<img src="${f.file.slice(OUT.length + 1)}">`).join('')
await writeFile(`${OUT}/pdf.html`, `<style>@page{size:1920px 1080px;margin:0}body{margin:0}img{display:block;width:1920px;height:1080px;break-after:page}</style>${imgs}`)
await pdfPage.goto(`file://${resolve(OUT)}/pdf.html`, { waitUntil: 'load' })
await pdfPage.pdf({ path: `${OUT}/slides.pdf`, width: '1920px', height: '1080px', printBackground: true })

await browser.close()
server.kill()
console.log(`${frames.length} frames → ${OUT}/slides.pptx, ${OUT}/slides.pdf`)
