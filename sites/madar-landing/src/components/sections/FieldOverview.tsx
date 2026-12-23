import { useState, type KeyboardEvent } from 'react';
import {
  FIELD_OVERVIEW,
  TARGETS,
  TARGET_TABS,
  TELEMETRY_FIELDS,
  type TargetKey,
} from '@/content/site';

interface FieldOverviewProps {
  /** Active celestial target, lifted to App so gallery cards can switch it too */
  target: TargetKey;
  onTargetChange: (target: TargetKey) => void;
}

/**
 * Targets section: editorial copy + stats beside an interactive observer
 * panel. Segmented tabs swap the sky diagram, photo and telemetry readout
 * for Kepler-186f, Europa and Titan.
 * RTL grid: copy + stats on the right, observer panel on the left.
 */
export function FieldOverview({ target, onTargetChange }: FieldOverviewProps) {
  const active = TARGETS[target];
  // Remember which image failed so a broken photo is hidden without an effect
  // (a later target has a different `src` and shows immediately).
  const [brokenImage, setBrokenImage] = useState<string | null>(null);
  const hideImage = brokenImage === active.image;

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowLeft') nextIndex = (index + 1) % TARGET_TABS.length;
    else if (event.key === 'ArrowRight') nextIndex = (index - 1 + TARGET_TABS.length) % TARGET_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TARGET_TABS.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const next = TARGET_TABS[nextIndex];
    onTargetChange(next.key);
    document.getElementById(`target-tab-${next.key}`)?.focus();
  };

  return (
    <section className="sec sec--ambient" id="targets" aria-labelledby="targets-heading">
      <div className="wrap targets-grid">
        <div>
          <p className="kicker">{FIELD_OVERVIEW.kicker}</p>
          <h2 className="sec-title" id="targets-heading">
            {FIELD_OVERVIEW.title}
          </h2>
          <p className="sec-sub">{FIELD_OVERVIEW.subtitle}</p>

          <div className="stats">
            {FIELD_OVERVIEW.stats.map((stat) => (
              <div key={stat.label}>
                <div className="stat-val">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="observer">
          <div className="seg-tabs" role="tablist" aria-label={FIELD_OVERVIEW.tabsLabel}>
            {TARGET_TABS.map((item, index) => (
              <button
                key={item.key}
                id={`target-tab-${item.key}`}
                className="seg-tab"
                type="button"
                role="tab"
                aria-selected={target === item.key}
                aria-controls="target-panel"
                tabIndex={target === item.key ? 0 : -1}
                data-target={item.key}
                onClick={() => onTargetChange(item.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div
            className="observer-panel"
            id="target-panel"
            role="tabpanel"
            aria-labelledby={`target-tab-${target}`}
            tabIndex={0}
          >
            <div className="sky-stage">
              <svg className="sky-svg" viewBox="0 0 280 150" fill="none" aria-hidden="true">
                <ellipse
                  cx="140"
                  cy="75"
                  rx="112"
                  ry="42"
                  stroke="var(--sky-ring-outer)"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                />
                <ellipse
                  id="sky-ring"
                  cx="140"
                  cy="75"
                  rx="78"
                  ry="29"
                  transform={active.ringRotate}
                  stroke="var(--sky-ring)"
                  strokeWidth="1.25"
                />
                <circle
                  cx="140"
                  cy="75"
                  r="14"
                  fill="var(--sky-disc-fill)"
                  stroke="var(--sky-disc-stroke)"
                  strokeWidth="1.25"
                />
                <circle cx="140" cy="75" r="5" fill="var(--ink)" />
                <circle id="sky-node" cx={active.cx} cy={active.cy} r="7" fill={active.color} />
                <circle
                  id="sky-halo"
                  cx={active.cx}
                  cy={active.cy}
                  r="13"
                  stroke={active.halo}
                  strokeWidth="1.15"
                />
              </svg>

              <img
                className="sky-img"
                id="sky-img"
                src={active.image}
                alt={active.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                style={hideImage ? { display: 'none' } : undefined}
                onError={() => setBrokenImage(active.image)}
              />
            </div>

            <div className="telemetry-rows">
              {TELEMETRY_FIELDS.map((field) => (
                <div key={field.key}>
                  <div className="t-key">{field.label}</div>
                  <div className="t-val" id={`t-${field.key}`}>
                    {active[field.key]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
