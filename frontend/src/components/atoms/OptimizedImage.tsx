import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

interface OptimizedImageProps extends ImageProps {
  aspectRatio?: 'portrait' | 'landscape' | 'square'
}

export const OptimizedImage = ({ className, aspectRatio, alt, ...props }: OptimizedImageProps) => {
  const ratios = {
    portrait: "aspect-[4/5]",
    landscape: "aspect-[16/9]",
    square: "aspect-square",
  }

  return (
    <div className={cn(
      "relative overflow-hidden bg-soft-grey",
      aspectRatio && ratios[aspectRatio],
      className
    )}>
      <Image
        {...props}
        alt={alt}
        className="object-cover transition-all duration-700 hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        loading={props.priority ? "eager" : "lazy"}
      />
    </div>
  )
}
