import { Hero } from '@/components/home/Hero';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Categories } from '@/components/home/Categories';
import { Pillars } from '@/components/home/Pillars';
import { Editorial } from '@/components/home/Editorial';
import { FounderNote } from '@/components/home/FounderNote';
import { VipList } from '@/components/home/VipList';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSignals />
      <Categories />
      <Pillars />
      <Editorial />
      <FounderNote />
      <VipList />
    </>
  );
}
