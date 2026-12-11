interface HexImageProps {
  src: string;
  alt: string;
  caption: string;
}

export default function HexImage({ src, alt, caption }: HexImageProps) {
  return (
    <figure className="arena-hero-art">
      <div className="arena-photo-glow" aria-hidden="true" />
      <div className="arena-photo-outline" aria-hidden="true" />
      <div className="arena-photo-frame hex-clip">
        <img className="hex-clip" src={src} alt={alt} width={540} height={960} fetchPriority="high" />
      </div>
      <span className="arena-art-hex arena-art-hex-top hex-clip" aria-hidden="true" />
      <span className="arena-art-hex arena-art-hex-bottom hex-clip" aria-hidden="true" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
