export default function portfolioImageLoader({ src, width, quality }) {
  if (
    /^https:\/\/(res\.cloudinary\.com|i\.ibb\.co|images\.pexels\.com)/.test(src)
  ) {
    const separator = src.includes("?") ? "&" : "?";
    return `${src}${separator}w=${width}&q=${quality || 75}`;
  }

  return src;
}