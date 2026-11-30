import { useTranslation } from 'react-i18next'
import { Button } from '../components/Button'
import { saveBlob as save } from './saveBlob'
import { svgDataUrl } from './sanitizeSvg'

async function svgToPng(svg: string): Promise<Blob> {
  const img = new Image()
  img.src = svgDataUrl(svg)
  await img.decode()
  const scale = 2
  const canvas = document.createElement('canvas')
  canvas.width = (img.naturalWidth || 800) * scale
  canvas.height = (img.naturalHeight || 500) * scale
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('png'))), 'image/png'),
  )
}

/**
 * Shows a sanitized SVG through <img> (never inline): images can't run scripts or load URLs.
 */
export function SvgView({ svg, alt, fileName }: { svg: string; alt: string; fileName: string }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <img src={svgDataUrl(svg)} alt={alt} className="h-auto w-full" data-testid="diagram" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="secondary"
          className="min-h-11"
          onClick={() => save(new Blob([svg], { type: 'image/svg+xml' }), `${fileName}.svg`)}
        >
          {t('visuals.downloadSvg')}
        </Button>
        <Button
          variant="secondary"
          className="min-h-11"
          onClick={() => void svgToPng(svg).then((b) => save(b, `${fileName}.png`))}
        >
          {t('visuals.downloadPng')}
        </Button>
      </div>
    </div>
  )
}
