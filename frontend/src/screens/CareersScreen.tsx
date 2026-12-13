import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { BackLink } from '../components/BackLink'
import { VideoGrid, VideoPlayer } from '../components/VideoGallery'
import { getCareerVideos } from '../content/animations'
import { useAsync } from '../lib/useAsync'

/** /careers/:animationId? — "Ирээдүйн инженер": 15 career videos (≈1 min each) and the player. */
export function CareersScreen() {
  const { t } = useTranslation()
  const { animationId } = useParams()
  const videos = useAsync('careers', getCareerVideos)
  const items = videos.data ?? []
  const basePath = '/careers'

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/home" label={t('nav.home')} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('careers.title')}</h1>
        <p className="mt-1 text-muted">{t('careers.subtitle')}</p>
      </div>

      {videos.data && items.length === 0 && <p className="text-muted">{t('careers.empty')}</p>}
      {items.length > 0 && <VideoGrid items={items} basePath={basePath} />}
      {animationId && items.length > 0 && (
        <VideoPlayer items={items} basePath={basePath} key={animationId} />
      )}
    </div>
  )
}
