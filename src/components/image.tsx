import { blurDataURLs } from '@/blur-data'
import NextImage, { type ImageProps } from 'next/image'

function pathOf(src: ImageProps['src']) {
  if (typeof src === 'string') {
    return src
  }
  return 'default' in src ? src.default.src : src.src
}

/**
 * `next/image` with the blur placeholder wired up. Everything behaves exactly as
 * `next/image` does; the only difference is that when the file has a preview in
 * `@/blur-data`, the photo fades up out of it instead of appearing over blank
 * space. Pass `placeholder` yourself to override.
 */
export default function Image({ src, placeholder, blurDataURL, ...props }: ImageProps) {
  const blur =
    blurDataURL ??
    (typeof src === 'object' && 'blurDataURL' in src ? src.blurDataURL : undefined) ??
    blurDataURLs[pathOf(src)]

  return <NextImage {...props} src={src} placeholder={placeholder ?? (blur ? 'blur' : 'empty')} blurDataURL={blur} />
}
