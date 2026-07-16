import { useState, type CSSProperties } from "react";
import type { EditorialAsset } from "../content/data";

export type ResponsiveEditorialAsset = Pick<
  EditorialAsset,
  "alt" | "attribution" | "derivatives"
> & {
  width?: number;
  height?: number;
};

type EditorialImageProps = {
  asset: ResponsiveEditorialAsset;
  className?: string;
  eager?: boolean;
  sizes?: string;
  style?: CSSProperties;
  objectPosition?: string;
  showCredit?: boolean;
};

export function EditorialImage({
  asset,
  className = "",
  eager = false,
  sizes = "(min-width: 64rem) 50vw, 100vw",
  style,
  objectPosition,
  showCredit = true,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`editorial-image ${className}`.trim()} style={style}>
      {failed ? (
        <div className="editorial-image__fallback" role="img" aria-label={asset.alt}>
          <span>MoodBoard</span>
          <strong>Illustration unavailable</strong>
        </div>
      ) : (
        <picture>
          <source
            type="image/avif"
            srcSet={`${asset.derivatives.avif640} 640w, ${asset.derivatives.avif1280} 1280w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${asset.derivatives.webp640} 640w, ${asset.derivatives.webp1280} 1280w`}
            sizes={sizes}
          />
          <img
            src={asset.derivatives.webp1280}
            alt={asset.alt}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            width={asset.width ?? 1280}
            height={asset.height ?? 960}
            style={objectPosition ? { objectPosition } : undefined}
            onError={() => setFailed(true)}
          />
        </picture>
      )}
      {showCredit && (
        <figcaption className="editorial-image__credit">{asset.attribution}</figcaption>
      )}
    </figure>
  );
}
