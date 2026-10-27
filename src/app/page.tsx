import Hero from '@/components/home/Hero';
import Benefits from '@/components/home/Benefits';
import Process from '@/components/home/Process';
import CtaBanners from '@/components/home/CtaBanners';
import { getBenefits, getProcessSteps } from '@/data/landing';

/**
 * Landing page (server component). Pulls content from the data-access layer
 * and composes the marketing sections. No client-side state needed here — the
 * coin animation is pure CSS.
 */
export default async function HomePage() {
  const [benefits, steps] = await Promise.all([
    getBenefits(),
    getProcessSteps(),
  ]);

  return (
    <>
      <Hero />
      <Benefits benefits={benefits} />
      <Process steps={steps} />
      <CtaBanners />
    </>
  );
}
