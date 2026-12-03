import { copyFile, rmdir, unlink } from 'node:fs/promises'
import { emptyRouteSegment } from '../lib/blog/static-routes.mjs'

const exportDir = new URL('../out/', import.meta.url)

async function removeIfPresent(remove, target) {
  try {
    await remove(target)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

for (const section of ['blog', 'tags']) {
  const empty = new URL(`${section}/${emptyRouteSegment}/`, exportDir)
  await Promise.all(
    ['index.html', 'index.txt'].map((file) => removeIfPresent(unlink, new URL(file, empty))),
  )
  await removeIfPresent(rmdir, empty)
}

await Promise.all(
  ['LICENSE', 'NOTICE'].map((file) =>
    copyFile(new URL(`../${file}`, import.meta.url), new URL(file, exportDir)),
  ),
)
