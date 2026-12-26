import { Fragment } from 'react';
import { ARCHITECTURE_GRAPH, FLOW_GRAPH } from '../content/projects';

function DownChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 6 8 10.5 12.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LeftArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16 10H4M9 5l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Layered model diagram for the Jam case study. It is built from real DOM nodes
 * instead of a fixed-aspect SVG so it stays readable and sharp at every width.
 */
export function ArchitectureGraph() {
  return (
    <figure className="sys-graph" data-reveal="">
      <div className="sys-graph__stage" role="img" aria-label={ARCHITECTURE_GRAPH.alt}>
        {ARCHITECTURE_GRAPH.rows.map((row, index) => (
          <Fragment key={row.label}>
            <div className="sys-graph__row">
              <span className="sys-graph__row-label">{row.label}</span>
              <div className="sys-graph__nodes">
                {row.nodes.map((node) => (
                  <span key={node} className="sys-graph__node">
                    {node}
                  </span>
                ))}
              </div>
            </div>
            {index < ARCHITECTURE_GRAPH.rows.length - 1 ? (
              <span className="sys-graph__arrow" aria-hidden="true">
                <DownChevron />
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>
      <figcaption className="sys-graph__caption">{ARCHITECTURE_GRAPH.caption}</figcaption>
    </figure>
  );
}

/** Design-to-code pipeline diagram for the Jam case study. */
export function FlowGraph() {
  return (
    <figure className="sys-flow" data-reveal="">
      <div className="sys-flow__stage" role="img" aria-label={FLOW_GRAPH.alt}>
        {FLOW_GRAPH.groups.map((group, index) => (
          <Fragment key={group.label}>
            <div className="sys-flow__group">
              <span className="sys-flow__group-label">{group.label}</span>
              <div className="sys-flow__nodes">
                {group.nodes.map((node) => (
                  <span key={node} className="sys-flow__node">
                    {node}
                  </span>
                ))}
              </div>
            </div>
            {index < FLOW_GRAPH.groups.length - 1 ? (
              <span className="sys-flow__arrow" aria-hidden="true">
                <LeftArrow />
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>
      <figcaption className="sys-graph__caption">{FLOW_GRAPH.caption}</figcaption>
    </figure>
  );
}
