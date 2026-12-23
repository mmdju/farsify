/* The article body.
 * Every paragraph below is plain JSX; edit it freely. */
export default function Article() {
  return (
    <>
<header className="my-5 flex items-center justify-between gap-5"><h1 className="text-xl font-normal tracking-normal text-foreground">Creating Product Launch Videos with Remotion</h1></header>
<div className="overflow-hidden rounded-lg border bg-muted p-2">
      <div className="relative aspect-video overflow-hidden">
        <img alt="Sanad launch screen reading: Your contracts. Your style." decoding="async" className="rounded-md object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} sizes="(max-width: 688px) calc(100vw - 72px), 656px" src="/images/sanad-preview.webp" />
      </div><div className="relative mt-3 pt-2 sm:mt-4 sm:pt-3" aria-label="Launch video timeline">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          <div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-card">
            <span className="absolute inset-y-0 right-7 z-10 w-[3px] bg-border" /><span className="absolute -top-[9px] left-[calc(100%-30px)] z-20 size-0 -translate-x-1/2 border-x-[8px] border-t-[9px] border-x-transparent border-t-border sm:-top-[12px] sm:border-x-[10px] sm:border-t-[12px]" />Problem
          </div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">Solution</div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">In action</div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">CTA</div>
        </div><div className="mt-2 grid grid-cols-21 gap-px sm:mt-3" aria-hidden="true">
          <span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" />
        </div>
      </div>
    </div>
<div className="mt-8 space-y-6 text-sm leading-normal text-foreground/65">
      <section id="start-with-references" className="scroll-mt-20" aria-labelledby="start-with-references-heading">
        <div className="space-y-6">
          <p>
            I used to begin product videos by opening a blank composition and animating the first nice-looking thing I could find. It felt productive, but it usually left me with ten polished seconds and no real story. For this launch film, I started by collecting references instead: product films, title sequences, interface transitions, type treatments, and even a few still posters.
          </p><p>
            I built the final piece with <a href="https://www.remotion.dev/" target="_blank" rel="noreferrer" className="inline-flex h-7 items-center gap-1.5 rounded-md bg-muted px-2 align-middle text-sm font-normal text-foreground transition-colors hover:bg-accent">
              <img alt="" loading="lazy" width={16} height={16} decoding="async" className="size-4 rounded-sm" style={{ color: "transparent" }} src="/icons/remotion.svg" />Remotion
            </a> because the film was really a small interface system: reusable scenes, product screenshots, shared typography, and timing that I expected to keep changing. React made that iteration feel much closer to designing a product than operating a traditional timeline.
          </p><aside className="rounded-xl bg-muted p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">References are ingredients, not instructions</p><p className="mt-2">
              I save a reference for one specific reason—the pacing, the crop, the type, or the transition. Naming what I like stops the moodboard from quietly becoming a template I copy.
            </p>
          </aside><p>
            Once the board had enough material, I looked for a shared feeling rather than a shared style. The references I kept were calm, precise, and confident. That became a useful constraint: the Sanad film should make contracts feel clear and considered, not loud or over-produced.
          </p>
        </div>
      </section><div className="[--primary:var(--text-editor-blue)] [--secondary:var(--text-editor-violet)]" aria-label="Product launch video journey">
        <div className="relative">
          <h2 className="text-xl text-foreground">Launch timeline</h2><div className="mt-4">
            <p className="text-sm leading-normal text-foreground/65">
              I treated the film as a journey instead of one continuous animation. Planning, production, and delivery each had a clear outcome, with enough overlap to keep the story moving while the visual system took shape.
            </p>
          </div>
        </div><div className="mt-12 overflow-x-auto pb-2">
          <div className="min-w-[620px]">
            <div className="mx-2 grid grid-cols-3 text-center text-[10px] font-normal tracking-[0.08em] text-foreground uppercase font-mono"><span>Planning</span><span>Production</span><span>Delivery</span></div><div className="relative mt-5 h-4" aria-hidden="true">
              <div className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary" /><span className="absolute top-1/2 left-2 size-3.5 -translate-y-1/2 rounded-full bg-primary" /><span className="absolute top-1/2 left-1/3 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" /><span className="absolute top-1/2 left-2/3 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary" /><span className="absolute top-1/2 right-2 size-3.5 -translate-y-1/2 rounded-full bg-secondary" />
            </div><div className="relative mx-2 mt-2">
              <div className="pointer-events-none absolute inset-0 grid grid-cols-12 divide-x divide-border" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><ol className="relative grid grid-cols-12 grid-rows-7 gap-y-2 py-4 text-xs text-foreground">
                <li className="col-span-3 col-start-1 row-start-1 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">Gather references</li><li className="col-span-3 col-start-3 row-start-2 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">Find the core promise</li><li className="col-span-3 col-start-3 row-start-3 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">Write the story beats</li><li className="col-span-4 col-start-4 row-start-4 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-secondary/20 px-3">Build the storyboard</li><li className="col-span-4 col-start-6 row-start-5 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-secondary/20 px-3">Design and animate</li><li className="col-span-3 col-start-8 row-start-6 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-secondary/10 to-secondary/20 px-3">Refine motion and sound</li><li className="col-span-4 col-start-9 row-start-7 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-secondary/10 to-secondary/25 px-3">Render the final cuts</li>
              </ol>
            </div>
          </div>
        </div>
      </div><section id="write-the-story" className="scroll-mt-20" aria-labelledby="write-the-story-heading">
        <div className="space-y-6">
          <p>
            A product launch video is not a product tour squeezed into fifteen seconds. I needed one thought that could survive the whole edit. For Sanad, that thought became: <strong className="font-normal text-foreground">your contracts can feel like your product</strong>. Everything that did not help that sentence was easy to remove.
          </p><p>
            I wrote the film as four beats before drawing a single frame. The labels were deliberately plain: problem, solution, in action, and CTA. If the story was not clear in those four lines, motion was not going to rescue it.
          </p><div className="overflow-x-auto rounded-2xl bg-background">
            <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
              <thead className="text-xs text-foreground/50 uppercase">
                <tr>
                  <th className="rounded-tl-xl border bg-muted px-4 py-3 font-normal text-foreground">Beat</th><th className="border bg-muted px-4 py-3 font-normal text-foreground">The question</th><th className="border bg-muted px-4 py-3 font-normal text-foreground">What I show</th><th className="rounded-tr-xl border bg-muted px-4 py-3 font-normal text-foreground">What it should feel like</th>
                </tr>
              </thead><tbody>
                <tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">Problem</td><td className="border bg-muted/20 px-4 py-3">Why should I care?</td><td className="border bg-muted/20 px-4 py-3">Generic, disconnected contracts</td><td className="border bg-muted/20 px-4 py-3">Familiar tension</td>
                </tr><tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">Solution</td><td className="border bg-muted/20 px-4 py-3">What changed?</td><td className="border bg-muted/20 px-4 py-3">“Your contracts. Your style.”</td><td className="border bg-muted/20 px-4 py-3">A small reveal</td>
                </tr><tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">In action</td><td className="border bg-muted/20 px-4 py-3">Can I believe it?</td><td className="border bg-muted/20 px-4 py-3">The real product doing the work</td><td className="border bg-muted/20 px-4 py-3">Simple and tangible</td>
                </tr><tr>
                  <td className="rounded-bl-xl bg-primary/10 px-4 py-3 font-normal text-foreground">CTA</td><td className="bg-primary/10 px-4 py-3">What happens next?</td><td className="bg-primary/10 px-4 py-3">One direct invitation</td><td className="rounded-br-xl bg-primary/10 px-4 py-3">Clear, not pushy</td>
                </tr>
              </tbody>
            </table>
          </div><p>
            This little table became my editing test. Whenever a scene grew too long, I asked which question it was answering. If I could not place it in one row, it probably belonged outside the film.
          </p>
        </div>
      </section><section id="build-the-storyboard" className="scroll-mt-20" aria-labelledby="build-the-storyboard-heading">
        <div className="space-y-6">
          <p>
            My first storyboard was intentionally rough. Each frame had a sentence, a screenshot, and an arrow describing the main motion. That was enough to check the rhythm without becoming attached to details. I wanted to know where the eye should land, what changed between scenes, and whether the product appeared early enough.
          </p><div className="rounded-xl border bg-muted p-1.5">
            <ol className="grid gap-1.5 sm:grid-cols-2">
              <li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">01</span><h3 className="mt-2 font-normal text-foreground">Collect the raw material</h3><p className="mt-1 text-sm leading-normal">Screenshots, product copy, logo assets, brand colours, and the clearest references.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">02</span><h3 className="mt-2 font-normal text-foreground">Draw the story beats</h3><p className="mt-1 text-sm leading-normal">One frame per idea. I write the purpose of the shot before describing its motion.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">03</span><h3 className="mt-2 font-normal text-foreground">Make a still animatic</h3><p className="mt-1 text-sm leading-normal">Place the frames on a timeline and watch the story before polishing any transition.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">04</span><h3 className="mt-2 font-normal text-foreground">Choose one visual rule</h3><p className="mt-1 text-sm leading-normal">For this film: crisp product UI, restrained type, and motion that always has a destination.</p>
              </li>
            </ol>
          </div><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">The storyboard is where I make cheap mistakes</p><p className="mt-2">
              Moving a rectangle in Figma costs seconds. Rebuilding a finished transition can cost an afternoon. I try to settle the order, emphasis, and rough duration while everything is still disposable.
            </p>
          </aside>
        </div>
      </section><section id="make-a-system" className="scroll-mt-20" aria-labelledby="make-a-system-heading">
        <div className="space-y-6">
          <p>
            Before animating, I turned the board into a tiny design system. The type scale, spacing, blue gradient, screen radius, and motion curves all lived in one place. The point was not engineering for its own sake. It meant that a late colour or copy change could travel through the whole film instead of becoming a scavenger hunt.
          </p><p>
            I also stopped thinking in seconds and began thinking in frames. At 30 fps, a 12-frame entrance feels quick, 24 frames feels deliberate, and a 60-frame hold gives the viewer time to read. Those numbers are not rules, but they gave me a shared language for tuning every scene.
          </p><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">What became reusable</p><ul className="mt-3 space-y-2">
              <li>A screen frame that accepts any product capture.</li><li>A title treatment with the same entrance and exit.</li><li>Shared springs, easing curves, colours, and safe areas.</li><li>Scene durations collected beside the story structure.</li>
            </ul>
          </aside>
        </div>
      </section><section id="animate-the-cut" className="scroll-mt-20" aria-labelledby="animate-the-cut-heading">
        <div className="space-y-6">
          <p>
            In Remotion, I composed the film as overlapping scenes rather than one long component. Each <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] text-foreground">Sequence</code>owned a single beat, and a small overlap gave transitions room to breathe. That made timing changes local: I could hold the product reveal a little longer without disturbing every keyframe that followed it.
          </p><div data-slot="code-block" data-variant="default" data-size="default" className="group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50 data-[size=sm]:text-xs border border-input text-foreground has-[>[data-slot=code-block-content]:focus-visible]:border-ring dark:bg-input/30 geist-portfolio-type">
            <div data-slot="code-block-header" className="flex min-w-0 shrink-0 items-center gap-2 px-3 pt-3 text-muted-foreground group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pt-2.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0">
              <div data-slot="code-block-title" className="min-w-0 truncate font-sans text-sm text-foreground group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5 font-normal">ProductLaunch.tsx</div><div data-slot="code-block-actions" className="-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-background [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-foreground/10">
                <button type="button" tabIndex={0} data-slot="code-block-copy-button" aria-label="Copy" className="group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" color="currentColor" className="" strokeWidth="2" stroke="currentColor">
                    <path d="M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /><path d="M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </button><span aria-live="polite" className="sr-only" />
              </div>
            </div><pre data-slot="code-block-content" data-numbered="true" dir="ltr" tabIndex={0} style={{ counterReset: "line 0" }} className="min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-3 py-3 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap"><code data-slot="code-block-code" className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0">
                <span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"export const ProductLaunch = () => ("}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"  <AbsoluteFill className=\"bg-[#11111a] text-white\">"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={0} durationInFrames={72}>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <OpeningMoment />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={60} durationInFrames={150}>"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <ProductStory />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={198} durationInFrames={72}>"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <CallToAction />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"  </AbsoluteFill>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">)</span></span>
              </code></pre>
          </div><p>
            Most of the animation came from a few values—opacity, scale, position, and clipping. The first version had more movement, but it made the product compete with the edit. The better cut was quieter. Type moved just enough to establish hierarchy, and the interface stayed still long enough to be understood.
          </p><div className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">A motion check I kept using</p><p className="mt-2">
              Pause on any frame. The layout should still make sense as a piece of graphic design. Then play it without sound. The story should still be readable. Motion can add energy, but it should not carry information the frame itself forgot to explain.
            </p>
          </div>
        </div>
      </section><section id="finish-the-film" className="scroll-mt-20" aria-labelledby="finish-the-film-heading">
        <div className="space-y-6">
          <p>
            The last part was less about adding polish and more about taking things away. I watched the cut at full speed, muted, and at half size. Those three views exposed different problems: pacing, unclear storytelling, and details too small to survive outside the editor.
          </p><p>
            I treated sound as structure rather than decoration. A small hit can make a reveal land, but it cannot fix a weak reveal. I locked the silent edit first, then used sound to underline moments that were already working.
          </p><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">My final-pass checklist</p><ul className="mt-3 space-y-2">
              <li>Can someone understand the promise without audio?</li><li>Does every screen stay visible long enough to read?</li><li>Is the product shown before the viewer loses interest?</li><li>Does the CTA ask for one clear next step?</li><li>Does the export still feel sharp at its real destination?</li>
            </ul>
          </aside><p>
            What I like about this workflow is that the finished film is not a sealed file. The structure is still there. Copy can change, another product screen can be dropped in, and the same story can be recut for a landing page or a vertical post without starting from zero.
          </p>
        </div>
      </section><section id="resources" className="scroll-mt-20" aria-labelledby="resources-heading">
        <div className="space-y-6">
          <p>These are the references I would start with before building a first product film in React.</p><div className="rounded-xl bg-muted p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">A useful order of work</p><p className="mt-2">
              Start with the story and a rough animatic. Build one complete scene in Remotion only after the visual system feels right. Once that scene works, extract the reusable pieces and let the rest of the film grow from them.
            </p>
          </div><ul className="divide-y rounded-xl border">
            <li>
              <a href="https://www.remotion.dev/" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">Remotion</span><span className="mt-1 block text-sm leading-normal">The main documentation and starting point for creating video with React.</span>
              </a>
            </li><li>
              <a href="https://www.remotion.dev/docs/" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">Remotion documentation</span><span className="mt-1 block text-sm leading-normal">Compositions, sequences, animation, assets, audio, and rendering.</span>
              </a>
            </li><li>
              <a href="https://www.remotion.dev/docs/resources" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">Remotion resources</span><span className="mt-1 block text-sm leading-normal">Templates, libraries, building blocks, and examples collected in one place.</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
    </>
  );
}
