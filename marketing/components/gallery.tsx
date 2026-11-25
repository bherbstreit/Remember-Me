'use client';

import { useState } from 'react';

const photos = [
  { asset: 'JoyfulFamilyPileupOnTheBed1', alt: 'A family piled together for a photograph', caption: '“Dad said one more picture, so we piled on!”' },
  { asset: 'Image11', alt: 'A couple posing for a wedding portrait', caption: 'A wedding portrait' },
  { asset: 'Image12', alt: 'A dog sitting on a lawn', caption: 'A quiet moment outdoors' },
];

export function Gallery() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const visible = hovered ?? focused ?? selected;

  return <div className="gallery" aria-label="Family photograph gallery">
    {photos.map(({ asset, alt }, index) => <button
      key={asset} type="button" className={`photo photo-${index}`}
      aria-label={alt} aria-controls="gallery-caption" aria-pressed={selected === index}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(index); }}
      onPointerLeave={() => setHovered(null)}
      onFocus={() => setFocused(index)} onBlur={() => setFocused(null)}
      onClick={() => setSelected(index)}
    >
      <img src={`/media/landing-${asset}.webp`} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} />
    </button>)}
    <p className={`caption caption-for-${visible}`} id="gallery-caption" role="status">
      <span>{photos[visible].caption}</span>
    </p>
  </div>;
}
