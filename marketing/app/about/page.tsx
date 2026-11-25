import { ArrowLink, Header, inquiry } from '../../components/site';

export const metadata = { title: 'About Us', alternates: { canonical: '/about/' } };

const paragraphs = [
  "This one is for Kwame, Deb, Grandpa Mike, Grandpa George, and the other family members and friends I’ve lost over the years.",
  "Sometimes I want to tell a story about one of them. Sometimes I just want to hear a story I’ve never heard. Getting everyone in the same room can be hard. People live far apart, and traveling to be together costs money. I started Reminising because I wanted people to have another way to gather and talk about someone they miss.",
  "I want there to be room for the stories you’d tell at the kitchen table. The joke they told a hundred times. The little thing they did for you that nobody else knew about. The memory a friend shares that makes you see them a little differently.",
  "I’m a UX researcher, and I’m building this by listening to how people already remember the people they’ve lost. I’m interviewing people and testing early versions to understand what makes it easier to share a memory and what people want to keep to themselves.",
  "I believe no one should grieve alone. Reminising is one way to make it easier to remember together."
];

export default function About() {
  return <>
    <Header />
    <main id="main" tabIndex={-1} className="reading">
      <h1>About Us</h1>
      <h2>Why I Started Reminising</h2>
      {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p>Bailey Herbstreit<br />Founder, Reminising</p>
      <div className="inquiry-links">
        <ArrowLink href={inquiry('Research participation')}>Participate in research</ArrowLink>
        <ArrowLink href={inquiry('Reminising inquiry')}>Get in touch</ArrowLink>
      </div>
    </main>
  </>;
}
