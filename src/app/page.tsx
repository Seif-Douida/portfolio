import { Proof } from '@/components/Proof';

export default function Home() {
  return (
    <div className="px-6 py-24">
      <h1 className="font-serif text-6xl">Seif Eddine Douida</h1>
      <p className="mt-4 text-parchment">AI that shows its work.</p>

      {/* Temporary: every homepage sword, until the sections land (replaced in Task 7). */}
      <p className="mt-10 max-w-[560px] text-[16px] leading-[1.7] text-parchment">
        MSc in AI and Data Science, <Proof id="msc-degree">Distinction</Proof>. It runs for{' '}
        <Proof id="pp-cost">$0 a month</Proof>. <Proof id="pp-injections">0 of 30</Proof> prompt injections hidden in
        reviews got through. Skills extracted at <Proof id="ji-eval">81% precision and 80% recall</Proof>. Refusals
        cut from <Proof id="ji-quota">18% to 5.4%</Proof> once I found the real quota.
      </p>
      <p className="mt-10 font-serif text-5xl">
        <Proof id="pp-injections" variant="underline">
          0 of 30
        </Proof>
      </p>
    </div>
  );
}
