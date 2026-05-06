import { NextResponse } from 'next/server'
import { readdir, readFile } from 'fs/promises'
import path from 'path'

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const cityDir = path.join(process.cwd(), 'public', 'city')

  try {
    const entries = await readdir(cityDir, { withFileTypes: true })
    const normalizedId = id.toLowerCase()

    const matched = entries.find((entry) => {
      if (!entry.isFile()) return false
      const parsed = path.parse(entry.name)
      return parsed.name.toLowerCase() === normalizedId
    })

    if (!matched) {
      return new NextResponse('Not Found', { status: 404 })
    }

    const filePath = path.join(cityDir, matched.name)
    const content = await readFile(filePath)
    const ext = path.extname(matched.name).toLowerCase()
    const contentType = MIME_BY_EXT[ext] ?? 'application/octet-stream'

    return new NextResponse(content, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    })
  } catch {
    return new NextResponse('Not Found', { status: 404 })
  }
}
