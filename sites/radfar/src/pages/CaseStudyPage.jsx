import { CaseHero, CaseSection, CaseVisual, NextProject, Prose, Tldr } from '../components/CaseBlocks';
import { CaseStudyToc } from '../components/CaseStudyToc';
import { ClickSpark } from '../components/ClickSpark';
import { CtaSection } from '../components/CtaSection';
import { ParticleField } from '../components/ParticleField';
import { useRevealOnScroll } from '../components/Reveal';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { ArchitectureGraph, FlowGraph } from '../components/SystemGraphs';
import { PROJECT_CASES } from '../content/projects';
import { COMMON_COPY, NAV, PAGE_DESCRIPTIONS, PAGE_TITLES } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';

function Block({ block }) {
  switch (block.kind) {
    case 'tldr':
      return <Tldr items={block.items} />;
    case 'prose':
      return <Prose block={block} />;
    case 'visual':
      return <CaseVisual imageKey={block.image} lead={block.lead} />;
    case 'architecture':
      return <ArchitectureGraph />;
    case 'flow':
      return <FlowGraph />;
    default:
      return null;
  }
}

/** Generic long-form case-study page, driven entirely by src/content/projects.ts. */
export default function CaseStudyPage({ slug }) {
  const project = PROJECT_CASES[slug];
  usePageMeta(PAGE_TITLES[slug], PAGE_DESCRIPTIONS[slug]);
  useRevealOnScroll(slug);

  if (!project) return null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        {NAV.skipToContent}
      </a>
      <ParticleField density={1} top={72} max={2560} contentStart=".csx-section" />
      <SiteHeader variant="minimal" />
      <main id="main-content" tabIndex={-1}>
        <CaseHero crumb={project.crumb} title={project.title} subheadline={project.subheadline} />
        <CaseVisual imageKey={project.heroImage} lead />

        <div className="cs-body">
          <CaseStudyToc sections={project.toc} ariaLabel={COMMON_COPY.onThisPage} />
          {project.sections.map((section) => (
            <CaseSection key={section.id} id={section.id} title={section.title}>
              {section.blocks.map((block, index) => (
                <Block key={`${section.id}-${block.kind}-${index}`} block={block} />
              ))}
            </CaseSection>
          ))}
        </div>

        <NextProject slug={project.next} />
        <CtaSection />
      </main>
      <SiteFooter />
      <ClickSpark />
    </>
  );
}
