export const ART = ['singers', 'mic', 'book', 'keys', 'drum', 'guitar', 'trumpet', 'violin', 'stand', 'headphones', 'speaker', 'spotlight', 'clapping', 'bible', 'praying', 'church', 'candle', 'dove', 'heart', 'sunrise', 'star', 'friends', 'fellowship', 'bus', 'calendar', 'envelope', 'pencil']

export type Post = {
  id: string; slug: string; title: string; blurb: string; body: string; tag: string; art: string
  photo_url: string | null; writer_name: string; writer_role: string; published: boolean; published_at: string | null; created_at: string
}

const TINTS = ['#F4B9A0', '#A9D5B5', '#EAD9AE', '#CFE0EC']
/** A writer keeps the same colour on every post. */
export const tintFor = (name: string) => TINTS[[...name.toLowerCase()].reduce((n, c) => n + c.charCodeAt(0), 0) % TINTS.length]

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200))

export const postDate = (value: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' }).format(new Date(value))
