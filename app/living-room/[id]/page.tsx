import { notFound } from 'next/navigation';
import { ThreadView } from '@/app/components/LivingRoom';

export const metadata = { title: 'The Living Room · Jessie Bell' };

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || n < 1) notFound();
  return (
    <section className="narrow">
      <ThreadView id={n} />
    </section>
  );
}
