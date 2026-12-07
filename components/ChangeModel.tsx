'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ChangeModelBlock } from '../content/types';

/*
 * Our model for change, told as you scroll (in the manner of Apple's product pages), following the Playbook.
 * The section is several screens tall and its stage sticks below the header while you scroll through it:
 *   1. the three ways we act (A, B, C) sit in a line, each with its description
 *   2. they travel round into a circle while the ring draws itself
 *   3. the added steps (Listen and Learn) pop into the gaps, and arrows show the cycle running clockwise
 *   4. the centre ("Lasting social change") appears inside the circle, with the closing caption
 * Without JavaScript every step shows as a plain list with the centre and caption below.
 * With reduced motion the section is one screen tall and shows the finished cycle.
 */

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const rad = (deg: number) => deg * Math.PI / 180;

type Point = { x: number; y: number };
type Node = { title: string; body: string; letter?: string; icon?: string; added: boolean };
type Layout = { w: number; h: number; line: Point[]; spots: Point[]; angles: number[]; centre: Point; r: number; narrow: boolean };

/* The cycle runs clockwise: each stage, then any added step that follows it */
function cycleOf(block: ChangeModelBlock): Node[] {
  return block.stages.flatMap((stage, i) => [
    { ...stage, added: false },
    ...(block.added ?? []).filter(step => step.after === i).map(step => ({ ...step, added: true })),
  ]);
}

function measure(el: HTMLElement, cycle: Node[]): Layout {
  const w = el.clientWidth, h = el.clientHeight, narrow = w < 560;
  /* On narrow screens the line runs down the left of the stage, with each stage's text beside it; elsewhere across it */
  const line = narrow ? [.1, .42, .74].map(f => ({ x: 30, y: h * f })) : [1 / 6, 1 / 2, 5 / 6].map(f => ({ x: w * f, y: h * .38 }));
  /* A slightly larger ring on narrow screens leaves room for the centre text below the top stage's title */
  const r = Math.min(w * (narrow ? .36 : .3), h * .34);
  const centre = { x: w / 2, y: h * (narrow ? .46 : .5) };
  /* The second stage (B) sits at the top, so A rises from the left and C from the right without crossing */
  const step = 360 / cycle.length;
  const stages = cycle.filter(node => !node.added);
  const top = cycle.indexOf(stages[1] ?? stages[0]);
  const angles = cycle.map((_, k) => 270 + (k - top) * step);
  const spots = angles.map(a => ({ x: centre.x + r * Math.cos(rad(a)), y: centre.y + r * Math.sin(rad(a)) }));
  return { w, h, line, spots, angles, centre, r, narrow };
}

export default function ChangeModel({ block }: { block: ChangeModelBlock }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [progress, setProgress] = useState(0);
  const [still, setStill] = useState(false);
  const cycle = cycleOf(block);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const box = stage.current, el = section.current;
      if (!box || !el) return;
      setStill(reduce.matches);
      /* With reduced motion on a narrow screen the finished cycle would be too cramped, so the plain list stays */
      setLayout(reduce.matches && box.clientWidth < 560 ? null : measure(box, cycleOf(block)));
      if (reduce.matches) { setProgress(1); return; }
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      setProgress(travel > 0 ? clamp(-rect.top / travel) : 1);
    };
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reduce.addEventListener('change', onScroll);
    /* Re-measure once the stage takes its animated size, and whenever it changes */
    const observer = new ResizeObserver(onScroll);
    if (stage.current) observer.observe(stage.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); reduce.removeEventListener('change', onScroll); };
  }, [block]);

  /* Scroll phases: descriptions fade, stages travel to the circle as the ring draws, the added steps pop in, then the centre appears */
  const narrow = layout?.narrow ?? false;
  const move = ease(span(progress, narrow ? .2 : .1, .42));
  const ring = span(progress, .3, .56);
  const pop = ease(span(progress, .54, .7));
  const centre = ease(span(progress, .7, .84));
  const descriptions = still || !layout ? 1 : 1 - span(progress, .04, narrow ? .16 : .18);
  const headingId = `${block.id}-heading`;
  const circumference = layout ? 2 * Math.PI * layout.r : 0;
  const step = 360 / cycle.length;
  let stageIndex = -1;

  return <section ref={section} className={`bi-model${layout ? ' bi-model-ready' : ''}${still ? ' bi-model-still' : ''}`} id={block.id} aria-labelledby={headingId}>
    <div className="bi-model-sticky">
      <div className="bi-model-inner">
        <header className="bi-model-head">
          {block.eyebrow && <p className="bi-label">{block.eyebrow}</p>}
          <h2 id={headingId}>{block.heading}</h2>
          {block.intro && <p className="bi-model-intro">{block.intro}</p>}
        </header>
        <div className="bi-model-stage" ref={stage}>
          {layout && <svg className="bi-model-lines" width={layout.w} height={layout.h} aria-hidden="true">
            <line x1={layout.line[0].x} y1={layout.line[0].y} x2={layout.line[2].x} y2={layout.line[2].y} style={{ opacity: 1 - move }}/>
            <circle cx={layout.centre.x} cy={layout.centre.y} r={layout.r} strokeDasharray={circumference} strokeDashoffset={circumference * (1 - ring)} transform={`rotate(${layout.angles[0]} ${layout.centre.x} ${layout.centre.y})`}/>
            {layout.angles.map(a => {
              const mid = a + step / 2, x = layout.centre.x + layout.r * Math.cos(rad(mid)), y = layout.centre.y + layout.r * Math.sin(rad(mid));
              return <path key={a} className="bi-model-arrow" d="M-6 -6 L3 0 L-6 6" transform={`translate(${x} ${y}) rotate(${mid + 90})`} style={{ opacity: pop }}/>;
            })}
          </svg>}
          {/* Every step in cycle order, so the list reads as the cycle: A, B, Learn, C, Listen */}
          <ol className="bi-model-nodes">{cycle.map((node, k) => {
            if (!node.added) stageIndex += 1;
            const i = stageIndex;
            let style: CSSProperties | undefined;
            if (layout) {
              const spot = layout.spots[k];
              if (node.added) style = { left: spot.x, top: spot.y, opacity: pop, scale: `${.6 + .4 * pop}` };
              else style = { left: layout.line[i].x + (spot.x - layout.line[i].x) * move, top: layout.line[i].y + (spot.y - layout.line[i].y) * move };
            }
            const row = narrow && !node.added && move === 0;
            return <li key={node.title} className={`bi-model-node${node.added ? ' bi-model-node-added' : ''}${row ? ' bi-model-node-row' : ''}`} style={style}>
              <span className="bi-model-roundel" aria-hidden="true">
                {node.letter ? <span className="bi-model-letter">{node.letter}</span> : node.icon && <span className="bi-model-icon" style={{ maskImage: `url("${node.icon}")`, WebkitMaskImage: `url("${node.icon}")` }}/>}
              </span>
              <div className="bi-model-text">
                <h3>{node.title}</h3>
                <p style={node.added ? undefined : { opacity: descriptions }}>{node.body}</p>
              </div>
            </li>;
          })}</ol>
          {/* The centre text sits a little below the middle, clear of the top stage's title, and is sized from the ring
              so it fits inside it on short windows (such as laptops with display scaling) */}
          <div className="bi-model-centre" style={layout ? { left: layout.centre.x, top: layout.centre.y + layout.r * .12, opacity: centre, scale: `${.85 + .15 * centre}`, '--model-r': `${layout.r}px` } as CSSProperties : undefined}>
            <h3>{block.centre.title}</h3>
            {block.centre.body && <p>{block.centre.body}</p>}
          </div>
        </div>
        {block.caption && <p className="bi-model-caption" style={layout ? { opacity: centre } : undefined}>{block.caption}</p>}
      </div>
    </div>
  </section>;
}
