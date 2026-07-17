/* Imagem otimizada de produto (WebP gerado por scripts/process-images.mjs).
   `img` é um item de imagemPrincipal/galeria: { src, srcLg, w, h, lgW, lgH }.
   width/height sempre presentes para evitar layout shift. */
export default function ShirtImg({
  img,
  alt,
  eager = false,
  large = false,
  className = "",
  sizes,
}) {
  return (
    <img
      src={large ? img.srcLg : img.src}
      width={large ? img.lgW : img.w}
      height={large ? img.lgH : img.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : "auto"}
      className={className}
      sizes={sizes}
    />
  );
}
