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

function StoryPhoto({ asset, alt, style }: { asset: string; alt: string; style: string }) {
  return <figure className={`story-photo story-photo--${style}`}>
    <img src={`/media/sample-${asset}.webp`} alt={alt}
      loading={style === 'portrait' ? 'eager' : 'lazy'} />
  </figure>;
}

export default function Sample() {
  return <>
    <Header />
    <main id="main" tabIndex={-1} className="sample-page">
      <article className="reading">
        <p className="eyebrow">Sample life story</p>
        <h1>Remembering Elaine</h1>
        <div className="story-context">
          <p><strong>3</strong> photographs</p>
          <div>
            <p>See how shared memories and photographs can come together in one life story.</p>
            <p className="story-status">Contributing and editing are unavailable in this sample.</p>
          </div>
        </div>
        <StoryPhoto asset="Img04431" alt="Black-and-white portrait of Elaine" style="portrait" />
        <p>{story[0]}</p>
        <StoryPhoto asset="Img11361" alt="A family posing together for a portrait" style="family" />
        <p>{story[1]}</p>
        <StoryPhoto asset="Property1Variant3" alt="A group on horseback outdoors" style="outdoors" />
        {story.slice(2).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </article>
    </main>
  </>;
}
