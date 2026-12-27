/** O Next.js não põe o caminho do GitHub Pages em imagens de `public`; esta função põe. */
export function asset(path: string): string {
  return path.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}` : path;
}
