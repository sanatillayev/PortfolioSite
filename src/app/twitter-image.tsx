// Reuse the OpenGraph image for Twitter/X cards.
// (`runtime` is intentionally not re-exported — Next.js can't statically detect
// a re-exported runtime field, so this route uses the default runtime.)
export { alt, size, contentType, default } from './opengraph-image'
