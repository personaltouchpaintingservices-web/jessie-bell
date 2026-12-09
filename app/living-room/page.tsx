import type { Metadata } from 'next';
import { ThreadList } from '@/app/components/LivingRoom';

export const metadata: Metadata = {
  title: 'The Living Room · Jessie Bell',
  description: 'Pull up a seat. A friendly, moderated space for adult readers to talk stories, characters and anything else.',
};

export default function LivingRoomPage() {
  return (
    <section className="narrow">
      <div className="eyebrow">Come on in</div>
      <h2>The Living Room</h2>
      <p>
        Kick off your heels and stay a while. This is where readers talk about the stories, the characters,
        what they want next, or anything on their mind. Adults only, text only, nothing explicit, and be kind.
      </p>
      <ThreadList />
    </section>
  );
}
