/**
 * Data access for Section 1 (physics images).
 *
 * Every screen gets images ONLY through these functions. Today they read the local seed
 * data; in Prompt 10 they switch to the AWS API (S3 + DynamoDB) without any screen changes.
 */
import { IMAGES, TOPICS } from './images'
import { GRADES, type Grade, type GradeSummary, type ImageItem, type Topic } from './types'

/** All grades with how many topics and images each has. */
export async function getGradeSummaries(): Promise<GradeSummary[]> {
  return GRADES.map((grade) => ({
    grade,
    topicCount: TOPICS.filter((t) => t.grade === grade).length,
    imageCount: IMAGES.filter((i) => i.grade === grade).length,
  }))
}

/** Topics for one grade, in curriculum order. */
export async function getTopics(grade: Grade): Promise<Topic[]> {
  return TOPICS.filter((t) => t.grade === grade)
}

/** Images for a grade, optionally only one topic. */
export async function getImages(grade: Grade, topicId?: string): Promise<ImageItem[]> {
  return IMAGES.filter((i) => i.grade === grade && (!topicId || i.topicId === topicId))
}

export async function getImage(id: string): Promise<ImageItem | undefined> {
  return IMAGES.find((i) => i.id === id)
}

const norm = (s: string) => s.toLocaleLowerCase().normalize('NFC').trim()

/** Search titles, descriptions and tags in both languages. Optionally limit to one grade. */
export async function searchImages(query: string, grade?: Grade): Promise<ImageItem[]> {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return IMAGES.filter((img) => {
    if (grade && img.grade !== grade) return false
    const topic = TOPICS.find((t) => t.grade === img.grade && t.id === img.topicId)
    const haystack = norm(
      [
        img.title.mn,
        img.title.en,
        img.description.mn,
        img.description.en,
        topic?.name.mn,
        topic?.name.en,
        ...img.tags,
      ].join(' '),
    )
    return words.every((w) => haystack.includes(w))
  })
}
