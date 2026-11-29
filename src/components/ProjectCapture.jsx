export default function ProjectCapture({
  src, compact, compactSize, width, height, alt, priority = false,
}) {
  const fullSize = `/projects/${src}.webp`;

  return (
    <a className="capture-link" href={fullSize} target="_blank" rel="noreferrer"
      aria-label={`View full-size capture in a new tab. ${alt}`}>
      <picture>
        {compact && (
          <source media="(max-width: 600px)" srcSet={`/projects/${compact}.webp`}
            width={compactSize[0]} height={compactSize[1]} />
        )}
        <img src={fullSize} width={width} height={height} alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined} decoding="async" />
      </picture>
    </a>
  );
}
