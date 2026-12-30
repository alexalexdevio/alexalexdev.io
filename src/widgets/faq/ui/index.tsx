'use client';

import { useId, useRef, useState } from 'react';
import { useUnit } from 'effector-react';
import { cn } from '@/shared/lib';
import { gsap, prefersReducedMotion, useGSAP, useScrollReveal } from '@/shared/lib/gsap';
import { Container, PlusIcon, SectionTitle } from '@/shared/ui';
import { questions } from '../config';
import { $openQuestion, questionToggled } from '../model';

export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [openIndex, toggle] = useUnit([$openQuestion, questionToggled]);
  useScrollReveal(root);

  return (
    <section ref={root} id="faq" className="pt-[clamp(64px,11vw,160px)]">
      <Container className="flex flex-wrap gap-x-16 gap-y-8">
        <SectionTitle className="flex-[1_1_280px]">Questions</SectionTitle>
        <div className="flex min-w-0 flex-[2_1_520px] flex-col border-b border-line">
          {questions.map((item, index) => (
            <FaqItem
              key={item.q}
              question={item.q}
              answer={item.a}
              open={openIndex === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

interface FaqItemProps {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}

function FaqItem({ question, answer, open, onToggle }: FaqItemProps) {
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  // Початкову висоту задаємо один раз; далі нею керує лише GSAP, щоб React не «стрибав» її до анімації.
  const [initiallyOpen] = useState(open);
  const mounted = useRef(false);

  useGSAP(
    () => {
      if (!mounted.current) {
        mounted.current = true;
        return;
      }
      gsap.to(panel.current, {
        height: open ? 'auto' : 0,
        duration: prefersReducedMotion() ? 0 : 0.5,
        ease: 'ol-out',
        overwrite: true,
      });
    },
    { dependencies: [open] },
  );

  return (
    <div data-fade className="border-t border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-6 bg-transparent py-5 text-left text-[clamp(19px,1.7vw,24px)] font-medium tracking-[-0.02em] text-inherit"
      >
        <span>{question}</span>
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-solid border-ghost transition-transform duration-300',
            open && 'rotate-45',
          )}
        >
          <PlusIcon />
        </span>
      </button>
      <div
        ref={panel}
        id={id}
        role="region"
        aria-label={question}
        inert={!open}
        className="overflow-hidden"
        style={initiallyOpen ? undefined : { height: 0 }}
      >
        <p className="m-0 max-w-[60ch] pr-14 pb-7 text-lg leading-[1.55] text-body">{answer}</p>
      </div>
    </div>
  );
}
