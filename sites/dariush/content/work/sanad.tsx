/* The article body.
 * Every paragraph below is plain JSX; edit it freely. */
export default function Article() {
  return (
    <>
<header className="pt-4 pb-10 sm:pb-12">
      <p className="text-xs text-foreground/65">Case Study · 2026</p><div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <span className="flex shrink-0 items-center gap-2">
          <img alt="Sanad logo" loading="lazy" width={60} height={60} decoding="async" className="size-6 rounded-sm object-cover" style={{ color: "transparent" }} src="/images/sanad-mark.svg" /><h1 className="text-xl text-foreground underline">Sanad</h1><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" color="currentColor" className="size-3.5 opacity-0 group-hover:opacity-100">
            <path d="M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg></span><ul aria-label="Project categories" className="flex min-w-0 flex-wrap justify-start gap-2 sm:justify-end">
          <li className="rounded-full border border-border/70 px-3 py-1 text-xs leading-5 text-foreground">SaaS</li><li className="rounded-full border border-border/70 px-3 py-1 text-xs leading-5 text-foreground">Freemium</li><li className="rounded-full border border-border/70 px-3 py-1 text-xs leading-5 text-foreground">Professional</li>
        </ul>
      </div><p className="mt-4 text-foreground/65 text-sm">
        A simpler way for freelancers and independent professionals to create, customize, send, sign, and manage contracts without getting lost in documents and disconnected workflows.
      </p>
    </header>
<div className="">
      <div className="">
        <img alt="Sanad contract workspace showing agreement editing and document preview" loading="lazy" width={1536} height={824} decoding="async" className="aspect-[1536/824] w-full rounded-md object-contain" style={{ color: "transparent" }} sizes="(max-width: 1024px) calc(100vw - 2.5rem), 688px" src="/images/sanad-hero.webp" />
      </div>
    </div>
<div className="mt-14 space-y-16 text-sm leading-normal text-foreground/65 sm:mt-16">
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">01 / THE IDEA</p><h2 id="about-heading" className="mt-3 text-base leading-snug text-balance text-foreground">I wanted contracts to feel less like paperwork.</h2>
        </header><div className="space-y-3 leading-normal">
          <p>
            I started Sanad after noticing how much busywork sat between agreeing to a project and actually starting it. A contract should help both people feel clear about the work. Creating one shouldn’t become a project of its own.
          </p><p>
            I built Sanad independently in 2026, taking it from the first product decisions through design, development, testing, and launch. I wanted to make a focused tool for freelancers and independent professionals.
          </p><p>The goal was to bring the essential steps together:</p><ul className="list-disc space-y-2 pl-5 marker:text-foreground/40">
            <li>Start with an agreement that fits the work.</li><li>Customize and review it in one place.</li><li>Send it for signing, then keep track of what happened.</li>
          </ul><p>That became Sanad: a simpler path from a client agreement to a signed contract you can find again.</p>
        </div><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Area</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">What Sanad provides</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Contract creation</td><td className="px-4 py-3 border bg-muted/20 ">Reusable templates for common professional agreements</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Customization</td><td className="px-4 py-3 border bg-muted/20 ">Editable details, contract content, and visual styles</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Signing</td><td className="px-4 py-3 border bg-muted/20 ">A way to request and collect signatures</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Organization</td><td className="px-4 py-3 border bg-muted/20 ">A dashboard for managing contracts</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Tracking and export</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Contract events, an audit trail, and professional PDF documents</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section><section id="problem" aria-labelledby="problem-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">02 / THE FRICTION</p><h2 id="problem-heading" className="mt-3 text-base leading-snug text-balance text-foreground">A straightforward agreement took too many disconnected steps.</h2>
        </header><div className="space-y-4">
          <p>
            The contract workflow was spread across tools. A freelancer could find a template online, edit a copy, export a PDF, email it to a client, and then search through messages later to see whether it had been signed.
          </p><p>
            Each step was manageable on its own. Together, they created friction at the moment people wanted to focus on starting the work.
          </p><p>I focused on the recurring pain points:</p><ul className="list-disc space-y-2 pl-5 marker:text-foreground/40">
            <li>Starting from a blank page or an old document.</li><li>Re-entering names, dates, payment terms, and project details.</li><li>Switching between an editor, PDF tools, email, and signing services.</li><li>Losing visibility once a contract left the editor.</li>
          </ul><p>
            I wasn’t trying to replace every contract platform. I wanted to make the common freelancer-to-client agreement easier to prepare, send, and manage.
          </p>
        </div><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Friction</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  ">What it means</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Opportunity</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Starting from scratch</td><td className="px-4 py-3 border bg-muted/20 ">Searching for a suitable agreement or reusing an old document</td><td className="px-4 py-3 border bg-muted/20 ">Start with relevant templates</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Manual editing</td><td className="px-4 py-3 border bg-muted/20 ">Repeatedly updating names, dates, and contract details</td><td className="px-4 py-3 border bg-muted/20 ">Make common details easier to customize</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Fragmented workflow</td><td className="px-4 py-3 border bg-muted/20 ">Switching between editors, PDF tools, and email</td><td className="px-4 py-3 border bg-muted/20 ">Bring the steps into one experience</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Inconsistent documents</td><td className="px-4 py-3 border bg-muted/20 ">Different formatting across agreements</td><td className="px-4 py-3 border bg-muted/20 ">Offer consistent document styles</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Poor visibility</td><td className="px-4 py-3 bg-primary/10   ">Uncertainty about an agreement’s status</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Show contract status and events together</td>
              </tr>
            </tbody>
          </table>
        </div><aside className="mt-8 rounded-2xl bg-muted/50 p-4 sm:p-6">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">THE QUESTION I WANTED TO ANSWER</p><p className="mt-2 text-foreground">What if creating a contract felt less like preparing paperwork and more like completing a simple, guided task?</p>
        </aside><p className="mt-5 text-sm leading-normal">
          This began as a product hypothesis informed by examining the workflow and existing tools, rather than a formal user research study. The friction I identified still needed validation with actual users.
        </p><figure className="mt-8 overflow-hidden">
          <img alt="Sanad agreement preview showing the client-facing contract style" loading="lazy" width={1600} height={1080} decoding="async" className="h-auto w-full rounded-xl" style={{ color: "transparent" }} sizes="(max-width: 1024px) calc(100vw - 2.5rem), 688px" src="/images/sanad-preview.webp" />
        </figure>
      </section><section id="highlight-templates" aria-labelledby="highlight-templates-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">03 / THE FIRST STEP</p><h2 id="highlight-templates-heading" className="mt-3 text-base leading-snug text-balance text-foreground">Start with a useful draft, not a blank page.</h2>
        </header><p className="mb-5 font-mono text-xs text-muted-foreground">FOCUS · TEMPLATES, CUSTOMIZATION, AND DOCUMENT EXPERIENCE</p><div className="space-y-4">
          <p>
            One of the first things I wanted to avoid was the <span className="text-foreground">blank-page problem</span>. A blank document gives users freedom, but it also asks them to decide what belongs in a contract, how it should be structured, and which details need changing. For someone who doesn’t write agreements regularly, that is a lot of work before they can even begin.
          </p><p>
            I made <span className="text-foreground">templates</span> the starting point. Instead of opening an empty editor, users could choose an agreement for the work they were doing and customize it with their own information. I started with a small collection and expanded it across common freelance and service work, including software development, consulting, design, photography, copywriting, and social media management.
          </p><p>
            The goal wasn’t to create hundreds of templates. It was to cover useful scenarios well enough that people could start without spending too long searching. I also wanted each resulting document to feel intentional, so I introduced styles such as <span className="text-foreground">Aurora and Ledger</span> instead of treating every agreement as the same plain PDF.
          </p><p>
            The design challenge was balancing customization with simplicity. Too many controls would turn <span className="text-foreground">Sanad</span> into the complicated editor I was trying to avoid. I focused on making common choices easy while keeping the experience centered on the agreement itself.
          </p>
        </div><div className="bg-muted border p-1 shadow-sm mt-8 rounded-lg">
          <ol className="grid gap-1 sm:grid-cols-3">
            <li className="rounded-md border border-border/70 bg-background shadow-sm p-3">
              <p className="font-mono text-xs text-muted-foreground">01</p><h3 className="mt-4 text-sm font-normal text-foreground">Choose</h3><p className="mt-2 text-xs leading-normal">Start with a relevant agreement</p>
            </li><li className="rounded-md border border-border/70 bg-background shadow-sm p-3">
              <p className="font-mono text-xs text-muted-foreground">02</p><h3 className="mt-4 text-sm font-normal text-foreground">Customize</h3><p className="mt-2 text-xs leading-normal">Edit the terms and presentation</p>
            </li><li className="rounded-md border border-border/70 bg-background shadow-sm p-3">
              <p className="font-mono text-xs text-muted-foreground">03</p><h3 className="mt-4 text-sm font-normal text-foreground">Finalize</h3><p className="mt-2 text-xs leading-normal">Review, export, or send</p>
            </li>
          </ol>
        </div><aside className="mt-7">Give users enough control to make a contract their own, without making them design the contract themselves.</aside><figure className="mt-8 overflow-hidden">
          <img alt="Sanad agreement editor with contract content and a live document preview" loading="lazy" width={1600} height={900} decoding="async" className="h-auto w-full rounded-xl" style={{ color: "transparent" }} sizes="(max-width: 1024px) calc(100vw - 2.5rem), 688px" src="/images/sanad-editor.webp" />
        </figure>
      </section><section id="highlight-signing" aria-labelledby="highlight-signing-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">04 / THE FULL JOURNEY</p><h2 id="highlight-signing-heading" className="mt-3 text-base leading-snug text-balance text-foreground">A contract isn’t finished when the document is written.</h2>
        </header><p className="mb-5 font-mono text-xs text-muted-foreground">FOCUS · SIGNING, TRACKING, AND CONTRACT MANAGEMENT</p><div className="space-y-4">
          <p>
            Early on, I realized a contract generator alone wouldn’t solve the whole problem. The user still needs to share the agreement, get it signed, and keep track of what happened. If those steps take place somewhere else, the workflow is fragmented again.
          </p><p>
            I built a <span className="text-foreground">signing flow</span> and a <span className="text-foreground">dashboard</span> where people could manage contracts and review activity. I also worked on an <span className="text-foreground">audit trail</span> to make important events visible, rather than asking users to reconstruct them from email and downloaded files.
          </p><p>
            This added complexity behind the scenes. A contract was no longer just a document; it had a lifecycle, and the interface needed to represent that clearly. The recipient’s flow needed to stay straightforward too: they shouldn’t need to understand <span className="text-foreground">Sanad</span> or navigate a full application just to complete their part.
          </p>
        </div><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Stage</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Product responsibility</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Draft</td><td className="px-4 py-3 border bg-muted/20 ">Prepare and revise an agreement</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Review</td><td className="px-4 py-3 border bg-muted/20 ">Present the contract before finalizing or sharing</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Send</td><td className="px-4 py-3 border bg-muted/20 ">Initiate a signing request</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Sign</td><td className="px-4 py-3 border bg-muted/20 ">Provide a focused signing experience</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Manage</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Keep contracts and their events accessible</td>
              </tr>
            </tbody>
          </table>
        </div><p className="mt-6">
          A feature can work perfectly on its own and still leave the user with an incomplete experience. Designing the full journey matters more than adding isolated capabilities.
        </p><figure className="mt-8 overflow-hidden">
          <img alt="Sanad signing request with signer status and activity history" loading="lazy" width={1500} height={900} decoding="async" className="h-auto w-full rounded-xl" style={{ color: "transparent" }} sizes="(max-width: 1024px) calc(100vw - 2.5rem), 688px" src="/images/sanad-signing.webp" />
        </figure>
      </section><section id="planning" aria-labelledby="planning-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">05 / CHOOSING THE SCOPE</p><h2 id="planning-heading" className="mt-3 text-base leading-snug text-balance text-foreground">I had to decide what would make the first version useful.</h2>
        </header><div className="space-y-4">
          <p>
            The hardest part of planning Sanad wasn’t finding features to add. It was deciding what the first version needed to do well. A full document editor, AI-generated contracts, team collaboration, complex approvals, and advanced analytics were all possible—but each one would add complexity before I knew it was needed.
          </p><p>
            So I centered the first release on one clear moment: a freelancer preparing an agreement for a client. I used that journey to separate the essentials from the ideas that could wait.
          </p>
        </div><ul className="mt-6 space-y-3 border-l border-border pl-5 text-sm leading-normal">
          <li>
            <span className="text-foreground">Build first:</span> private accounts, templates, customization, PDF export, and a contract dashboard.
          </li><li>
            <span className="text-foreground">Support the next step:</span> signing requests, activity history, and clear document styles.
          </li><li>
            <span className="text-foreground">Leave room for later:</span> team collaboration and AI generation, until the core workflow proved useful.
          </li>
        </ul><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Area</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  ">Priority</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Reasoning</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Authentication</td><td className="px-4 py-3 border bg-muted/20 ">Essential</td><td className="px-4 py-3 border bg-muted/20 ">Give users a private workspace</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Templates and customization</td><td className="px-4 py-3 border bg-muted/20 ">Essential</td><td className="px-4 py-3 border bg-muted/20 ">Remove the blank-page problem and make agreements reusable</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">PDF generation</td><td className="px-4 py-3 border bg-muted/20 ">Essential</td><td className="px-4 py-3 border bg-muted/20 ">Produce a shareable document</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Dashboard</td><td className="px-4 py-3 border bg-muted/20 ">Essential</td><td className="px-4 py-3 border bg-muted/20 ">Keep contracts organized</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Signing requests and audit trail</td><td className="px-4 py-3 border bg-muted/20 ">Important</td><td className="px-4 py-3 border bg-muted/20 ">Support the next step and make activity visible</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Document styles</td><td className="px-4 py-3 border bg-muted/20 ">Important</td><td className="px-4 py-3 border bg-muted/20 ">Improve the final presentation</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Team collaboration and AI generation</td><td className="px-4 py-3 bg-primary/10   ">Deferred</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Add complexity beyond the initial audience and core workflow</td>
              </tr>
            </tbody>
          </table>
        </div><p className="mt-7">
          I also introduced a free plan limited to three contracts per month, while reserving features such as email sending and watermark removal for Pro. The intention was to let people experience the core product before needing to pay, with more advanced workflow features available through an upgrade.
        </p><div className="bg-muted mt-5 border p-1 rounded-xl shadow-sm">
          <div className="border rounded-xl border-border/70 p-5 sm:p-7 bg-background">
            <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">SIMPLIFIED USER JOURNEY</p><ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">01</p><p className="mt-2 text-sm font-normal text-foreground">Dashboard</p><p className="mt-1 text-sm">Start a new contract</p>
              </li><li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">02</p><p className="mt-2 text-sm font-normal text-foreground">Template selection</p><p className="mt-1 text-sm">Choose an agreement type</p>
              </li><li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">03</p><p className="mt-2 text-sm font-normal text-foreground">Customize &amp; review</p><p className="mt-1 text-sm">Edit details, terms, and style</p>
              </li><li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">04</p><p className="mt-2 text-sm font-normal text-foreground">Export PDF</p><p className="mt-1 text-sm">Save the document</p>
              </li><li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">05</p><p className="mt-2 text-sm font-normal text-foreground">Send to sign</p><p className="mt-1 text-sm">Request a signature</p>
              </li><li className="border-t border-border/70 pt-3">
                <p className="font-mono text-xs text-muted-foreground">06</p><p className="mt-2 text-sm font-normal text-foreground">Manage contracts</p><p className="mt-1 text-sm">View documents and activity</p>
              </li>
            </ol>
          </div>
        </div><p className="mt-6">
          Each screen needed a clear job: the dashboard for orientation and management, templates for getting started, the editor for customization, and the signing experience for completing the agreement. I didn’t want people to learn the whole product before they could do something useful. The recurring principle was to make the next action obvious.
        </p>
      </section><section id="execution" aria-labelledby="execution-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">06 / BUILDING</p><h2 id="execution-heading" className="mt-3 text-base leading-snug text-balance text-foreground">I connected the screens, documents, and account logic.</h2>
        </header><div className="space-y-4">
          <p>
            I built Sanad with Next.js and TypeScript, using Tailwind CSS and shadcn/ui for the interface, Neon PostgreSQL for data, and Better Auth for authentication. I chose a familiar stack so I could focus my time on the product decisions and the contract workflow.
          </p><p>
            As I built each screen, I treated it as part of one connected experience. The dashboard needed to orient people, the editor needed to give the agreement room, and the signing page needed to keep attention on the next action. Shared typography, spacing, and reusable components tied those moments together.
          </p>
        </div><ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <li className="rounded-xl border border-border/70 bg-muted/30 p-4">
            <h3 className="text-sm font-normal text-foreground">The visible work</h3><p className="mt-2 text-sm leading-normal">Clear forms, document previews, useful empty states, and feedback after each action.</p>
          </li><li className="rounded-xl border border-border/70 bg-muted/30 p-4">
            <h3 className="text-sm font-normal text-foreground">The system work</h3><p className="mt-2 text-sm leading-normal">Private routes, account access, usage limits, document permissions, and reliable signing events.</p>
          </li>
        </ul><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Layer</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Technology</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Framework</td><td className="px-4 py-3 border bg-muted/20 ">Next.js</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Language</td><td className="px-4 py-3 border bg-muted/20 ">TypeScript</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Styling</td><td className="px-4 py-3 border bg-muted/20 ">Tailwind CSS v4</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">UI components</td><td className="px-4 py-3 border bg-muted/20 ">shadcn/ui</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Authentication</td><td className="px-4 py-3 border bg-muted/20 ">Better Auth</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Database</td><td className="px-4 py-3 border bg-muted/20 ">Neon PostgreSQL</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Analytics</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Umami</td>
              </tr>
            </tbody>
          </table>
        </div><h3 className="mt-9 text-base font-normal text-foreground">Handling the less visible work</h3><div className="mt-4 space-y-4">
          <p>
            A large part of a SaaS happens outside its main interface. Authentication, protected routes, account settings, usage limits, database relationships, and document access all have to work together.
          </p><p>
            I had to think through what happens when someone reaches a monthly contract limit, how a signing request connects to the right contract, which pages are private or public, how events are stored and displayed, and how incomplete or invalid input is handled.
          </p><p>
            I also considered access controls and rate limiting for sensitive operations such as authentication and signing requests. These concerns are less visible in the finished design, but they affect whether people can trust the product with private documents.
          </p>
        </div><h3 className="mt-9 text-base font-normal text-foreground">Balancing quality and shipping</h3><p className="mt-4">
          I had to learn when to stop refining. It’s easy to spend hours adjusting an interface, especially when you care about visual design, but a polished screen doesn’t help if the workflow is incomplete. I learned to move between visual refinement and functional work, distinguishing details that improved usability from details that were simply satisfying to polish.
        </p>
      </section><section id="testing" aria-labelledby="testing-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">07 / CHECKING THE DETAILS</p><h2 id="testing-heading" className="mt-3 text-base leading-snug text-balance text-foreground">I tested the whole journey, not just the buttons.</h2>
        </header><p className="mb-5 font-mono text-xs text-muted-foreground">PRODUCT TESTING · INTERACTION REFINEMENT · RELEASE CHECKS</p><div className="space-y-4">
          <p>
            As Sanad came together, I tried to use it as someone seeing it for the first time. I followed the path from a new account to a finished agreement and asked a simple question at each step: would I know what to do next, and would I trust the result?
          </p><p>That kept my attention on the details with the biggest effect on confidence:</p>
        </div><ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          <li className="flex gap-3 text-sm leading-normal">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-foreground/40" /><span>The agreement preview matches the exported PDF.</span>
          </li><li className="flex gap-3 text-sm leading-normal">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-foreground/40" /><span>Missing or invalid information is easy to spot and fix.</span>
          </li><li className="flex gap-3 text-sm leading-normal">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-foreground/40" /><span>Signing status and activity are clear after sending.</span>
          </li><li className="flex gap-3 text-sm leading-normal">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-foreground/40" /><span>Forms and document views remain usable on mobile.</span>
          </li>
        </ul><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Area</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">What I focused on checking</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Authentication</td><td className="px-4 py-3 border bg-muted/20 ">Sign-in, sign-up, and account access</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Contract creation</td><td className="px-4 py-3 border bg-muted/20 ">Template selection and editable fields</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Validation</td><td className="px-4 py-3 border bg-muted/20 ">Missing information and invalid input</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">PDF output</td><td className="px-4 py-3 border bg-muted/20 ">Formatting, content, and visual consistency</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Signing</td><td className="px-4 py-3 border bg-muted/20 ">Request and recipient-facing flows</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Dashboard and usage</td><td className="px-4 py-3 border bg-muted/20 ">Contract status, event visibility, plan limits, and monthly resets</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Responsive UI</td><td className="px-4 py-3 border bg-muted/20 ">Layouts, overflow, and touch targets</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Error handling</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Clear feedback when something goes wrong</td>
              </tr>
            </tbody>
          </table>
        </div><div className="mt-7 space-y-4">
          <p>
            I paid attention to desktop and mobile layouts. Forms, tables, and document previews can become crowded on smaller screens, so the goal was to preserve clarity and functionality within the available space.
          </p><p>
            The most useful checks were end-to-end scenarios: starting as a new account holder, choosing a template, editing the contract, reviewing it, and proceeding to export or signing. Moving through the actual journey helped reveal places where the product could technically work while still asking too much effort from the user.
          </p>
        </div><aside className="mt-8 rounded-2xl bg-muted/50 p-4 sm:p-6">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">WHAT TESTING TAUGHT ME</p><p className="mt-3 text-foreground">A successful action isn’t always a successful experience.</p><p className="text-sm leading-normal">
            A button can work, a form can submit, and a document can generate while the user is still unsure what happened or what to do next. That pushed me to pay closer attention to feedback, states, and transitions.
          </p>
        </aside><p className="mt-5 text-sm leading-normal">
          This describes the areas I focused on during product checks; it isn’t a claim that every scenario was formally tested against a documented test suite.
        </p>
      </section><section id="landing-page" aria-labelledby="landing-page-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">08 / TELLING THE STORY</p><h2 id="landing-page-heading" className="mt-3 text-base leading-snug text-balance text-foreground">The product had to make sense before someone signed up.</h2>
        </header><div className="space-y-4">
          <p>
            Once the product worked, I still had to help someone understand it before they signed up. I wanted the landing page to answer three things quickly: what Sanad does, who it is for, and how it helps with the work in front of them.
          </p><p>
            Instead of leading with a long feature list, I showed the same path the product was built around—from choosing a template to sending an agreement. Screenshots and a short product video made that story tangible.
          </p>
        </div><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Section</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Purpose</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Hero</td><td className="px-4 py-3 border bg-muted/20 ">Explain the product and establish the primary action</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Product preview</td><td className="px-4 py-3 border bg-muted/20 ">Show what the application looks like</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Templates and customization</td><td className="px-4 py-3 border bg-muted/20 ">Demonstrate how people start and tailor agreements</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Signing and management</td><td className="px-4 py-3 border bg-muted/20 ">Show the broader workflow</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Pricing and final action</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Explain Free and Pro and offer a clear next step</td>
              </tr>
            </tbody>
          </table>
        </div><div className="mt-7 space-y-4">
          <p>
            The page needed enough information to make the product concrete without becoming difficult to scan. A clear hierarchy let the main value appear early, with supporting sections for people who wanted more detail.
          </p><p>
            I also made a launch video with Remotion and screen recordings. After experimenting with different approaches, I combined typography, transitions, and actual product footage. The story introduced the problem, presented Sanad, showed customization and signing, then ended with the product identity.
          </p><p>
            I preferred this to purely decorative animation because I wanted people to see the interface and understand how it worked. Motion is most useful when it explains something, not simply when it makes a page feel more impressive.
          </p><p>
            Alongside the visual work, I set up basic SEO foundations including metadata, a sitemap, robots configuration, and Open Graph assets, and worked on how pages appeared in browser tabs and shared links. A product needs to be discoverable and understandable as well as functional.
          </p>
        </div>
      </section><section id="branding" aria-labelledby="branding-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">09 / SHAPING THE IDENTITY</p><h2 id="branding-heading" className="mt-3 text-base leading-snug text-balance text-foreground">I wanted Sanad to feel clear, calm, and credible.</h2>
        </header><div className="space-y-4">
          <p>
            Contracts are naturally associated with formal documents, legal language, and administration. I wanted Sanad to feel modern enough that creating an agreement felt like a normal part of someone’s workflow, while retaining the credibility the work requires.
          </p><p>
            I leaned toward a restrained visual language. Rather than relying on heavy gradients or decorative illustrations, I wanted the interface and typography to do most of the work. Because the product involves reading and editing documents, it needed to remain comfortable over longer sessions. That meant paying attention to contrast, spacing, hierarchy, and information density.
          </p>
        </div><div className="mt-7 overflow-x-auto rounded-2xl bg-background">
          <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
            <thead className="text-xs text-foreground/50 uppercase">
              <tr>
                <th className="border bg-muted px-4 py-3 font-normal text-foreground rounded-tl-xl ">Element</th><th className="border bg-muted px-4 py-3 font-normal text-foreground  rounded-tr-xl">Direction</th>
              </tr>
            </thead><tbody>
              <tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Personality</td><td className="px-4 py-3 border bg-muted/20 ">Professional, calm, approachable</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Typography</td><td className="px-4 py-3 border bg-muted/20 ">Clear, modern sans-serif</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Layout</td><td className="px-4 py-3 border bg-muted/20 ">Structured, spacious, content-first</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Color</td><td className="px-4 py-3 border bg-muted/20 ">Restrained palette with purposeful accents</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Components</td><td className="px-4 py-3 border bg-muted/20 ">Subtle borders and consistent spacing</td>
              </tr><tr>
                <td className="px-4 py-3 border bg-muted/20 font-normal text-foreground">Motion</td><td className="px-4 py-3 border bg-muted/20 ">Functional, understated transitions</td>
              </tr><tr>
                <td className="px-4 py-3 bg-primary/10 rounded-bl-xl  font-normal text-foreground">Document styles</td><td className="px-4 py-3 bg-primary/10  rounded-br-xl ">Distinct presentation without unnecessary complexity</td>
              </tr>
            </tbody>
          </table>
        </div><div className="mt-7 space-y-4">
          <p>
            The identity needed to carry across the dashboard, editor, templates, settings, previews, and launch material. Sanad has two connected visual contexts: an interface that helps people work efficiently, and a final document that represents them professionally when shared.
          </p><p>
            I kept the presentation minimal so the product could speak for itself. The logo, typography, interface, document styles, and launch materials needed to feel like parts of the same product. For Sanad, the goal was consistency rather than decoration.
          </p>
        </div><figure className="mt-8 grid gap-3 sm:aspect-[4/3] sm:grid-cols-[2fr_3fr] sm:grid-rows-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 bg-muted/30 sm:col-start-1 sm:row-start-1 sm:aspect-auto">
            <img alt="Sanad emblem on a deep green textured background" loading="lazy" decoding="async" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 35vw, 380px" src="/images/sanad-brand-1.webp" />
          </div><div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 bg-muted/30 sm:col-start-1 sm:row-start-2 sm:aspect-auto">
            <img alt="Sanad browser identity and application icon" loading="lazy" decoding="async" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 35vw, 380px" src="/images/sanad-brand-2.webp" />
          </div><div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 bg-muted/30 sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:aspect-auto">
            <img alt="Sanad brand applications across a watch, social profile, logo grid, and apparel" loading="lazy" decoding="async" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 50vw, 570px" src="/images/sanad-brand-3.webp" />
          </div>
        </figure>
      </section><section id="reflection" aria-labelledby="reflection-heading" className="scroll-mt-24">
        <header className="mb-3">
          <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">10 / WHAT I LEARNED</p><h2 id="reflection-heading" className="mt-3 text-base leading-snug text-balance text-foreground">Launching taught me what building alone couldn’t answer.</h2>
        </header><div className="space-y-4">
          <p>
            Sanad took me from an early idea through product decisions, design, development, and launch. I underestimated how much detail a complete contract workflow would need, and I sometimes polished screens longer than the product needed.
          </p><p>
            After launch, Sanad didn’t reach the audience I had hoped for. That was difficult, but it showed me that a complete, carefully made product still needs to solve a validated problem and reach the people who have it.
          </p><p>If I started again, I would:</p><ul className="list-disc space-y-2 pl-5 marker:text-foreground/40">
            <li>Talk with potential users before committing to the full workflow.</li><li>Test a smaller version of the idea and learn where people get stuck.</li><li>Build outward from evidence, while treating distribution as part of the product work.</li>
          </ul><p>
            I’m glad I built Sanad. It taught me how to carry an idea all the way into a usable product—and why building it well is only one part of making it matter.
          </p>
        </div>
      </section>
    </div>
    </>
  );
}
