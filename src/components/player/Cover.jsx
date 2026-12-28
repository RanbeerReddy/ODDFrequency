import { useState } from 'react';

// Do not recursively replace a failed URL with another failing URL.
export default function Cover({ src, alt, className }) {
  const [failed, setFailed] = useState(null);
  if (!src || failed === src) {
    return <span className={className + ' cover-placeholder'} aria-hidden="true">OF</span>;
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(src)} />;
}
