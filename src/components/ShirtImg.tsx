import type { SyntheticEvent } from "react";

interface ShirtImgProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export default function ShirtImg({
  src,
  fallbackSrc,
  alt,
  className = "",
  eager = false,
}: ShirtImgProps) {
  function usarFallback(event: SyntheticEvent<HTMLImageElement>): void {
    if (!fallbackSrc) return;

    const imagem = event.currentTarget;
    imagem.onerror = null;
    imagem.src = fallbackSrc;
  }

  return (
    <img
      src={src}
      onError={usarFallback}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
