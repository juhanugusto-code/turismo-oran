const PASSTHROUGH_PREFIXES = ['http://', 'https://', 'data:', '#'] as const;

/**
 * Prefixes a canonical root-relative asset path (e.g. `/images/oran/foo.webp`)
 * with Astro's configured `BASE_URL` without introducing double slashes.
 * External URLs, `data:` URIs, and `#` hash anchors are returned unchanged.
 */
export function withBase(
  assetPath: string,
  baseUrl: string = import.meta.env.BASE_URL || '/',
): string {
  if (!assetPath) {
    return assetPath;
  }

  if (PASSTHROUGH_PREFIXES.some((prefix) => assetPath.startsWith(prefix))) {
    return assetPath;
  }

  const trimmedBase = baseUrl.trim().replace(/\/+$/, '');
  const normalizedBase =
    !trimmedBase || trimmedBase === '/'
      ? ''
      : trimmedBase.startsWith('/')
        ? trimmedBase
        : `/${trimmedBase}`;

  if (
    normalizedBase &&
    (assetPath === normalizedBase || assetPath.startsWith(`${normalizedBase}/`))
  ) {
    return assetPath;
  }

  const normalizedAsset = assetPath.trim().replace(/^\/+/, '');
  return `${normalizedBase}/${normalizedAsset}`;
}

/**
 * Resolves `withBase(assetPath)` against `site.origin` when `site` is defined
 * so OpenGraph and WhatsApp preview crawlers always receive a full `https://` URL,
 * falling back cleanly to `withBase(assetPath)` during local root builds.
 */
export function toAbsoluteUrl(
  assetPath: string,
  site?: URL,
  baseUrl: string = import.meta.env.BASE_URL || '/',
): string {
  if (!assetPath) {
    return assetPath;
  }

  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }

  const resolvedPath = withBase(assetPath, baseUrl);

  if (!site) {
    return resolvedPath;
  }

  return new URL(resolvedPath, site.origin).toString();
}
