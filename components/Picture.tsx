import { picture, srcSet } from '@/lib/pictures';

type Props = { name: string; alt: string; sizes: string; className?: string; eager?: boolean };

/** Any prepared picture, with its real dimensions so nothing shifts as it loads. */
export function Picture({ name, alt, sizes, className, eager = false }: Props) {
  const { width, height, widths } = picture(name);
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <img
        src={`/img/${name}-${widths.at(-1)}.webp`}
        srcSet={srcSet(name, 'webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}
