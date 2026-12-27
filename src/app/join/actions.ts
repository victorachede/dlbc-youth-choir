'use server'

import { getDb } from '@/lib/db'
import { tellAdmins } from '@/lib/notify'

const BRANCHES = ['Makurdi', 'Guma', 'Konshisha', 'Wannune', 'Oju', 'Otukpo']
const VOICES = ['Soprano', 'Alto', 'Tenor', 'Bass', 'Not sure yet']

export type JoinInput = {
  name: string; phone: string; email: string; branch: string; voicePart: string
  experience: string; message: string; website?: string
}

export async function submitApplication(input: JoinInput): Promise<{ ok: boolean; error?: string }> {
  // Honeypot: real people never fill this hidden field.
  if (input.website) return { ok: true }

  const name = input.name.trim().slice(0, 120)
  const phone = input.phone.trim().slice(0, 40)
  const email = input.email.trim().slice(0, 160)
  const experience = input.experience.trim().slice(0, 300)
  const message = input.message.trim().slice(0, 1500)

  if (!name || !phone) return { ok: false, error: 'Please enter your name and phone number.' }
  if (!BRANCHES.includes(input.branch) || !VOICES.includes(input.voicePart)) {
    return { ok: false, error: 'Please pick a branch and a voice part.' }
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: 'That email address looks off.' }

  const db = getDb()
  if (!db) return { ok: false, error: 'Applications are not open yet. Please try again soon.' }

  try {
    await db`insert into applications (name, phone, email, branch, voice_part, experience, message)
             values (${name}, ${phone}, ${email || null}, ${input.branch}, ${input.voicePart}, ${experience || null}, ${message || null})`
    await tellAdmins({ name, branch: input.branch, voicePart: input.voicePart })
    return { ok: true }
  } catch {
    return { ok: false, error: 'Something went wrong saving your application. Please try again.' }
  }
}
