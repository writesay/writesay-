import { getImageProps, type ImageProps } from 'next/image'

export function ResponsiveImage({ preview, ...options }: ImageProps & { preview?: boolean }) {
  const { props } = getImageProps(options)
  const previewProps = preview && getImageProps({ ...options, sizes: '96px', fetchPriority: 'low' }).props
  // Next generates the responsive sources here, and the browser handles loading.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...(previewProps || props)} data-image-source={preview ? props.src : undefined} data-image-srcset={preview ? props.srcSet : undefined} data-image-sizes={preview ? props.sizes : undefined} />
}
