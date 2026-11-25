import { Gallery } from '../components/gallery';
import { ArrowLink, Header, inquiry } from '../components/site';

const shareTagline = "Celebrating a loved one's life & legacy";
const shareImage = {
  url: '/media/reminising-share.jpg',
  width: 1200,
  height: 1200,
  alt: 'Reminising logo over a wall of framed photographs',
};

export const metadata = {
  alternates: { canonical: '/' },
  description: shareTagline,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Reminising',
    title: 'Reminising',
    description: shareTagline,
    images: [shareImage],
  },
  twitter: {
    card: 'summary',
    title: 'Reminising',
    description: shareTagline,
    images: [shareImage],
  },
};

const steps = [
  ['Find or start a profile', 'The planned platform will let you look up a life story by name or start a remembrance.'],
  ['Complete a self-paced interview', 'Share memories and add photographs at your own pace.'],
  ['Invite others', 'Invite family and friends to add memories and tell the story together.'],
];

const questions = [
  ['What is Reminising?', 'Reminising is a project to help families and friends gather photographs and memories and tell a fuller story of someone they miss. You can explore the sample on this site.'],
  ['Can I start a remembrance years after someone died?', 'Yes. You can gather stories whenever you feel ready. Online remembrance profiles are still in development.'],
  ['Who will be able to see or contribute to a remembrance?', 'We’re designing ways for family and friends to contribute. Visibility, invitations, and access rules are still being decided.'],
  ['How will guided interviews work?', 'The planned platform includes a self-paced interview with prompts for sharing memories. Guided interviews are still in development.'],
  ['Do I have to record my voice?', 'Typed answers are planned. Voice recording availability and how recordings and transcripts would be handled are still being decided.'],
  ['What will AI do with the memories we share?', 'The planned platform would use AI to help organize contributions into a draft life story for people to read and review. This feature is still in development.'],
  ['How can I correct details in a story?', 'We plan to let people review story drafts. The process for flagging and correcting details is still being designed.'],
  ['What if we remember the same thing differently?', 'Two people can remember the same moment differently. We’re exploring how to share those perspectives in a life story.'],
  ['Can I create an account or search for someone?', 'Account creation, login, person search, and online remembrance profiles are unavailable in this release. You can explore the sample life story or contact us about the project.'],
  ['What is available in the Phoenix area?', 'Contact Bailey to ask about looking through photos together, digitizing what we can, and recording stories you’d like to tell.'],
];

export default function Home() {
  return <>
    <Header home />
    <main id="main" tabIndex={-1}>
      <div className="hero">
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <h1>Tell their life story,<br className="desktop-break" /> one memory at a time.</h1>
            <p>Celebrate the life of someone who has died. Bring together the people who knew them to share photographs and memories and tell a fuller story of who they were for years to come.</p>
            <a className="button" href="#how-it-works">See how it works</a>
          </div>
          <Gallery />
        </div>
      </div>
      <section className="wrap how" id="how-it-works" aria-labelledby="how-heading">
        <h2 id="how-heading">How it works</h2>
        <p className="planned">The online remembrance platform is in development.</p>
        <ol className="steps">{steps.map(([title, copy], index) => <li key={title}>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <h3>{title}</h3><p>{copy}</p>
        </li>)}</ol>
        <article className="sample-card">
          <img className="sample-thumbnail" src="/media/landing-Image11.webp" alt="A couple’s wedding portrait in an arched frame" loading="lazy" width="350" height="444" />
          <div>
            <h2>Sample | Elaine’s life story</h2>
            <p>You want to know your loved one’s story will be told with care. Explore a sample to see how an interview, treasured photos and shared memories can come together to celebrate a life.</p>
            <ArrowLink href="/sample-life-story/">See Elaine’s life story</ArrowLink>
          </div>
        </article>
      </section>
      <section className="search-band" aria-labelledby="search-heading">
        <div className="wrap">
          <h2 id="search-heading">Who are you looking for?</h2>
          <div className="search-demo">
            <div className="search-preview" aria-hidden="true">
              <span><img src="/media/landing-SearchIcon.svg" alt="" width="22" height="22" /> Enter their name…</span>
              <button type="button" disabled>Search</button>
            </div>
            <p className="profile-cta" aria-hidden="true">Start a remembrance profile</p>
            <p className="search-status"><span>Coming soon</span><span className="sr-only">. Person search and remembrance profiles are in development.</span></p>
          </div>
        </div>
      </section>
      <section className="phoenix" id="phoenix" aria-labelledby="phoenix-heading">
        <div className="wrap">
          <h2 id="phoenix-heading">Located near Phoenix, AZ?</h2>
          <p>Have a box of photos you’ve been meaning to go through? Ask about looking through the photos together, digitizing what we can, and recording the stories you’d like to tell.</p>
          <ArrowLink href={inquiry('Phoenix storytelling services')}>Contact our founder, Bailey</ArrowLink>
        </div>
      </section>
      <section className="faq wrap" id="faq">
        <h2>Frequently asked questions</h2>
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>
    </main>
  </>;
}
