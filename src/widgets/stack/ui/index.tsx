'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, SplitText, useGSAP, useScrollReveal } from '@/shared/lib/gsap';
import { Container, SectionTitle } from '@/shared/ui';
import { extraStack, mainStack } from '../config';

export function Stack() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLParagraphElement>(null);
  useScrollReveal(root);

  // Слова «засвічуються» одне за одним у такт скролу.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!list.current) return;
        SplitText.create(list.current, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              opacity: 0.12,
              stagger: 0.1,
              ease: 'none',
              scrollTrigger: { trigger: list.current, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 },
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="stack" className="pt-[clamp(64px,11vw,160px)]">
      <Container>
        <SectionTitle className="mb-[clamp(32px,4vw,56px)]">Stack</SectionTitle>
        <p
          ref={list}
          className="m-0 text-[clamp(24px,4.2vw,76px)] leading-[1.12] font-medium tracking-[-0.04em]"
        >
          {mainStack.join(', ')}, <span className="text-faint">{extraStack.join(', ')}.</span>
        </p>
      </Container>
    </section>
  );
}
