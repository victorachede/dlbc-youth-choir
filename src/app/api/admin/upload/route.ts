import { handleUpload, type HandleUploadBody } from '@vercel/blob/client'
import { isAdmin } from '@/lib/admin-auth'
import { MAX_UPLOAD, UPLOAD_TYPES } from '@/lib/uploads'

/** Gives a signed-in admin's browser a one-off pass to send a file straight to storage, so size isn't capped by us. */
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody
  try {
    const answer = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        if (!(await isAdmin())) throw new Error('Not signed in.')
        return { allowedContentTypes: UPLOAD_TYPES, maximumSizeInBytes: MAX_UPLOAD, addRandomSuffix: true }
      },
    })
    return Response.json(answer)
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Upload refused.' }, { status: 400 })
  }
}
