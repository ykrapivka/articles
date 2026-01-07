import React, { useState } from 'react';
import { Skeleton } from '@mui/material';

interface ImageLoaderProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  skeletonHeight?: number | string;
}

export const ImageLoader: React.FC<ImageLoaderProps> = ({ className, style, src, alt, skeletonHeight, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && (
        <Skeleton
          variant="rectangular"
          className={className}
          height={skeletonHeight}
          style={{ ...style }}
          animation="wave"
        />
      )}
      <img
        src={src}
        alt={alt}
        className={className}
        style={{ ...style, display: isLoaded ? (style?.display || 'block') : 'none' }}
        onLoad={() => setTimeout(() => setIsLoaded(true), 500)}
        {...props}
      />
    </>
  );
};
