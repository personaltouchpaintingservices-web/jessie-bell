import type { Metadata } from 'next';
import { ThreadList } from '@/app/components/LivingRoom';

export const metadata: Metadata = {
  title: 'The Living Room · Jessie Bell',
  description: 'Pull up a seat. A friendly, moderated space for adult readers to talk stories, characters and anything else.',
};

export default function LivingRoomPage() {
  return (
    <>
      <section className="lr-hero">
        <figure className="lr-photo">
          <img src="/images/jessie-living-room.jpg" alt="Jessie Bell in pink pyjama shorts and a white tank top, taking a mirror selfie" />
          <figcaption>AI-assisted portrait of Jessie</figcaption>
        </figure>
        <div className="lr-copy">
          <div className="lr-script">Come on in&hellip;</div>
          <h1>The Living Room</h1>
          <p className="lr-lead">
            Kick off your heels, love. This is my favourite room in the house: the place where we curl up and
            talk about the stories, the characters, what you&rsquo;re dying to see next, or anything at all.
          </p>
          <ul className="lr-rules">
            <li>Adults 18+ only</li>
            <li>Flirty, never graphic</li>
            <li>Be kind to each other</li>
            <li>I read every post 💋</li>
          </ul>
          <div className="buttons">
            <a className="btn" href="#start">Start a conversation</a>
            <a className="btn secondary" href="#talk">See what&rsquo;s being said</a>
          </div>
        </div>
      </section>
      <section className="narrow" id="talk">
      <ThreadList />
      </section>
    </>
  );
}
