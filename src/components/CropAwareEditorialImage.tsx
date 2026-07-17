import { useState, type CSSProperties } from "react";
import type { ResponsiveCropAssetV232 } from "../content/v2-3-2/crop-schema";

export function CropAwareEditorialImage({
  asset,
  className = "",
  eager = false,
}: {
  asset: ResponsiveCropAssetV232;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const style = {
    "--crop-compact-ratio": `${asset.compact.width} / ${asset.compact.height}`,
    "--crop-wide-ratio": `${asset.wide.width} / ${asset.wide.height}`,
  } as CSSProperties;

  return (
    <figure
      className={`editorial-image crop-aware-image ${className}`.trim()}
      data-crop-aware="true"
      style={style}
    >
      {failed ? (
        <div className="editorial-image__fallback" role="img" aria-label={asset.alt}>
          <span>MoodBoard</span>
          <strong>Illustration unavailable</strong>
        </div>
      ) : (
        <picture>
          <source media="(min-width: 48rem)" type="image/avif" srcSet={asset.wide.avif} />
          <source media="(min-width: 48rem)" type="image/webp" srcSet={asset.wide.webp} />
          <source type="image/avif" srcSet={asset.compact.avif} />
          <source type="image/webp" srcSet={asset.compact.webp} />
          <img
            src={asset.compact.webp}
            alt={asset.alt}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            width={asset.compact.width}
            height={asset.compact.height}
            onError={() => setFailed(true)}
          />
        </picture>
      )}
    </figure>
  );
}
