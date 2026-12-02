import { rmdir, unlink } from 'node:fs/promises'
import { emptyRouteSegment } from '../lib/blog/static-routes.mjs'

async function removeIfPresent(remove, target) {
  try {
    await remove(target)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

for (const section of ['blog', 'tags']) {
  const empty = new URL(`../out/${section}/${emptyRouteSegment}/`, import.meta.url)
  await Promise.all(
    ['index.html', 'index.txt'].map((file) => removeIfPresent(unlink, new URL(file, empty))),
  )
  await removeIfPresent(rmdir, empty)
}
