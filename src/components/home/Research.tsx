import Image from 'next/image';
import thesis from '@/assets/research-thesis.jpg';
import { Glow } from '@/components/Glow';
import { Section } from '@/components/Section';

export function Research() {
  return (
    <Section id="research" label="Research" title="Research" glow={<Glow size={760} style={{ top: 40, left: -420 }} />}>
      <div className="reveal mt-12 grid grid-cols-1 items-center gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_400px] min-[900px]:gap-[72px]">
        <div className="flex max-w-[620px] flex-col gap-[18px]">
          <span className="font-mono text-[12px] text-gold">MSC THESIS · UNIVERSITY OF HULL</span>
          <h3 className="font-serif text-[28px] leading-[1.1] min-[900px]:text-[30px]">
            Finding the cosmic web’s thinnest threads
          </h3>
          <p className="text-[17px] leading-[1.7] text-parchment">
            I trained a residual 3D U-Net to find thin, sparse filaments in real galaxy survey data (SDSS). I built a
            dataset of more than 3,000 voxelised 3D density fields, with ground truth from a topological algorithm
            based on persistent homology.
          </p>
          <p className="text-[17px] leading-[1.7] text-parchment">
            What I want to work on next: trustworthy and neurosymbolic AI, models whose reasoning can be checked.
          </p>
        </div>
        <figure className="w-full max-w-[400px]">
          <Image
            src={thesis}
            alt="Seif presenting the 3D Residual U-Net architecture from his MSc thesis"
            sizes="400px"
            className="block aspect-[4/5] w-full rounded-frame object-cover object-[50%_40%]"
          />
          <figcaption className="mt-3 font-mono text-[12px] text-parchment">Presenting the 3D Residual U-Net</figcaption>
        </figure>
      </div>
    </Section>
  );
}
