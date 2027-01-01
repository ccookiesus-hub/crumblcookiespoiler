"use client";

import { useEffect, useRef, useState } from "react";
import CookieArt from "./CookieArt";

// Official Crumbl photo, with our drawn illustration as a fallback if the photo can't load.
export default function FlavorImage({ item, size = 132 }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);

  // The photo may fail before React is ready to catch the error, so check once after loading.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (!item.img || failed) return <CookieArt art={item.art} name={item.name} size={size} />;
  return (
    <img
      ref={ref}
      src={item.img}
      srcSet={item.img_small ? `${item.img_small} 240w, ${item.img} 480w` : undefined}
      sizes={`${size}px`}
      alt={item.alt || `Crumbl ${item.name}`}
      title={item.alt || `Crumbl ${item.name}`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="flavor-photo"
    />
  );
}
