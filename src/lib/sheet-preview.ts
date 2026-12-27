/** A small picture of the top of a sheet's first page, made in the uploader's browser. */
export async function sheetPreview(file: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs')
  pdfjs.GlobalWorkerOptions.workerPort ??= new Worker(new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url), { type: 'module' })
  const task = pdfjs.getDocument({ data: await file.arrayBuffer() })
  try {
    const page = await (await task.promise).getPage(1)
    const viewport = page.getViewport({ scale: 560 / page.getViewport({ scale: 1 }).width })
    const full = document.createElement('canvas')
    full.width = 560
    full.height = Math.ceil(viewport.height)
    await page.render({ canvas: full, viewport, background: '#fff' }).promise

    // Start just above the first ink, so a wide top margin does not fill the picture.
    const pixels = full.getContext('2d')!.getImageData(0, 0, full.width, full.height).data
    let first = 0
    while (first < pixels.length && !(pixels[first] < 215 && pixels[first + 3] > 0)) first += 4
    const top = first < pixels.length ? Math.max(Math.floor(first / 4 / full.width) - 12, 0) : 0

    const cut = document.createElement('canvas')
    cut.width = 560
    cut.height = 291
    const ctx = cut.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, cut.width, cut.height)
    ctx.drawImage(full, 0, -top)
    return cut.toDataURL('image/jpeg', 0.66)
  } finally {
    await task.destroy()
  }
}
