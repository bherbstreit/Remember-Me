import { Header } from '../../components/site';

export const metadata = { title: 'Elaine’s sample life story', alternates: { canonical: '/sample-life-story/' } };

const story = [
  'Elaine was known for her big heart and unwavering belief in those around her. Her generosity of spirit and sense of humor made her a light in the lives of many.',
  'A mother, sister, daughter, and friend, Elaine brought warmth, kindness, and an adventurous spirit to all who knew her. She grew up alongside her siblings, sharing a lifetime of love, laughter, and cherished family traditions.',
  'While working as a server, Elaine met her future husband through a mutual friend. He offered her a position at his chiropractic office. Through dedication and hard work, she soon became the heart of the practice, running the front office with warmth and efficiency.',
  'Elaine’s proudest role in life was being a mother to her son. He grew up with the unwavering support of a mother who believed in him completely. He fondly remembers her love for adventure, always seeking out new experiences and encouraging those around her to embrace life’s journey with open arms.',
  'Elaine left behind a legacy of love, resilience, and boundless generosity. In honor of her adventurous spirit, her family scattered her ashes and planted a tree in her memory.',
  'May Elaine’s light continue to shine through the lives she touched.',
];

const photos = [
  ['Img04431', 'Black-and-white portrait of Elaine'],
  ['Img11361', 'A group of four posing for a family portrait'],
  ['Property1Variant3', 'A group on horseback outdoors'],
];

export default function Sample() {
  return <>
    <Header />
    <main id="main" tabIndex={-1} className="sample-page">
      <article className="reading">
        <p className="eyebrow">Sample life story</p>
        <h1>Remembering Elaine</h1>
        <p className="sample-notice">This read-only demonstration uses a pseudonym and omits identifying details. Contributions and editing are unavailable.</p>
        <div className="story-photos">
          {photos.map(([asset, alt]) => <img key={asset} src={`/media/sample-${asset}.webp`} alt={alt} />)}
        </div>
        {story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <a href="/#how-it-works">Return to How it works</a>
      </article>
    </main>
  </>;
}
