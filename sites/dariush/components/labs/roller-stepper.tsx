"use client";

import { useState } from "react";
import { cn, playSound } from "@/lib/utils";

/* Roller Stepper — a mechanical quantity reel with a brass side rib. */

const VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const MAX = VALUES[VALUES.length - 1];

const ROOT =
  "group/roller relative flex h-[88px] w-[176px] shrink-0 items-center gap-4 [--roller-ease:linear(0,0.035_4%,0.15_10%,0.39_18%,0.69_28%,0.92_38%,1.045_48%,1.065_56%,1.037_68%,1.008_82%,1)] data-[value=1]:[--roller-step:1] data-[value=2]:[--roller-step:0] data-[value=3]:[--roller-step:-1] data-[value=4]:[--roller-step:-2] data-[value=5]:[--roller-step:-3] data-[value=6]:[--roller-step:-4] data-[value=7]:[--roller-step:-5] data-[value=8]:[--roller-step:-6] data-[value=9]:[--roller-step:-7] data-[value=10]:[--roller-step:-8]";

const STEP = "translate-y-[calc(var(--roller-step)*76px)] transition-transform duration-[620ms] ease-[var(--roller-ease)] motion-reduce:transition-none";

const RIB =
  "absolute inset-y-[3px] w-[10px] overflow-hidden bg-[linear-gradient(90deg,#9a390c,#f5a33b_42%,#c45a15_64%,#7e2909)] shadow-[inset_0_0_3px_var(--foreground)] after:absolute after:-inset-y-[170px] after:inset-x-0 after:bg-[repeating-linear-gradient(to_bottom,transparent_0_8px,color-mix(in_oklab,var(--foreground)_25%,transparent)_9px_13px,color-mix(in_oklab,var(--card)_30%,transparent)_14px_17px)] after:transition-transform after:duration-[620ms] after:ease-[var(--roller-ease)] after:translate-y-[calc(var(--roller-step)*17px)] dark:shadow-[inset_0_0_3px_rgb(0_0_0_/_0.45)] dark:after:bg-[repeating-linear-gradient(to_bottom,transparent_0_8px,rgb(0_0_0_/_0.35)_9px_13px,rgb(0_0_0_/_0.18)_14px_17px)] motion-reduce:after:transition-none";

const BUTTON =
  "grid h-[44px] w-[50px] touch-manipulation cursor-pointer place-items-center rounded-[5px] text-foreground/75 transition-[background-color,transform] duration-150 hover:bg-card/70 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-90 aria-disabled:cursor-default aria-disabled:text-foreground/25 aria-disabled:active:scale-100 motion-reduce:transition-none";

const PILL =
  "relative isolate flex h-[122px] w-[448px] items-center gap-8 rounded-full border-2 border-card/85 pl-[50px] pr-8 before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--card)_65%,transparent),color-mix(in_oklab,var(--muted-foreground)_25%,var(--muted))_48%,color-mix(in_oklab,var(--card)_60%,var(--muted)))] before:shadow-[inset_0_2px_2px_var(--card),inset_1px_0_2px_var(--card),0_18px_25px_-7px_color-mix(in_oklab,var(--foreground)_20%,transparent),0_3px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent)] dark:before:bg-[linear-gradient(to_bottom,#242128,#1b191e_48%,#121115)] dark:before:shadow-[inset_0_2px_2px_rgb(0_0_0_/_0.2),inset_1px_0_2px_rgb(0_0_0_/_0.18),0_18px_25px_-7px_rgb(0_0_0_/_0.5),0_3px_5px_rgb(0_0_0_/_0.3)]";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 20 12" className={cn("h-3 w-[19px] fill-current", down && "rotate-180")} aria-hidden="true">
      <path d="M8.6 1.5a2 2 0 0 1 2.8 0l6.7 6.7a1.4 1.4 0 0 1-1 2.4H2.9a1.4 1.4 0 0 1-1-2.4Z" />
    </svg>
  );
}

function Reel({ selected, soften = false }: { selected: number; soften?: boolean }) {
  return (
    <>
      {VALUES.map((value) => {
        const distance = Math.abs(value - selected);
        return (
          <span className="grid h-[76px] shrink-0 place-items-center" key={value}>
            <span
              className={cn(
                "grid h-[42px] w-[54px] place-items-center rounded-[3px] border border-foreground/10 text-[40px] leading-none font-semibold text-foreground/85 shadow-[inset_0_1px_0_var(--card)] dark:border-black/45 dark:shadow-[inset_0_1px_0_rgb(0_0_0_/_0.45)]",
                "transition-[filter,opacity] duration-[620ms] motion-reduce:transition-none",
                soften && distance === 2 && "opacity-60 blur-[1.5px]",
                soften && distance > 2 && "opacity-20 blur-[3px]"
              )}
            >
              <span className="inline-block -translate-x-[4px] -translate-y-px">{value}</span>
            </span>
          </span>
        );
      })}
    </>
  );
}

function Window({ quantity }: { quantity: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ fontFamily: "var(--font-caveat-semibold), var(--font-caveat), cursive" }}
      aria-hidden="true"
    >
      <div className="absolute top-1/2 -left-4 -mt-[190px] h-[380px] w-[140px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,var(--foreground)_24%,var(--foreground)_76%,transparent)]">
        <div
          className={cn(
            "absolute top-1/2 left-[30px] -mt-[142px] flex w-[78px] flex-col rounded-[3px] border border-card/60 bg-linear-to-br from-muted via-background to-muted py-[27px] shadow-[9px_13px_16px_-6px_color-mix(in_oklab,var(--foreground)_22%,transparent),0_2px_3px_color-mix(in_oklab,var(--foreground)_8%,transparent),inset_1px_1px_1px_var(--card)] dark:shadow-[9px_13px_16px_-6px_rgb(0_0_0_/_0.42),0_2px_3px_rgb(0_0_0_/_0.24),inset_1px_1px_1px_var(--card)]",
            STEP
          )}
        >
          <Reel selected={quantity} soften />
        </div>
      </div>
      <div className="absolute top-1/2 -right-2 -left-2 z-20 h-[33px] -translate-y-1/2 rounded-sm bg-linear-to-b from-muted-foreground/20 via-foreground/50 to-muted-foreground/30 shadow-[inset_0_1px_2px_var(--card)] dark:from-black/25 dark:via-black/55 dark:to-black/35" />
      <div className="absolute inset-0 z-30 rounded-[10px] border border-foreground/25 bg-linear-to-b from-muted-foreground/45 via-card to-muted-foreground/35 p-[3px] shadow-[0_1px_1px_var(--card),inset_0_2px_3px_color-mix(in_oklab,var(--foreground)_25%,transparent)] dark:border-black/55 dark:from-[#211e25] dark:via-[#17151b] dark:to-[#100f13] dark:shadow-[0_1px_1px_rgb(0_0_0_/_0.28),inset_0_2px_3px_rgb(0_0_0_/_0.3)] group-focus-visible/control:ring-2 group-focus-visible/control:ring-ring group-focus-visible/control:ring-offset-4 group-focus-visible/control:ring-offset-background">
        <div className="relative h-full overflow-hidden rounded-[6px] bg-muted shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_30%,transparent)] dark:bg-[#17151a] dark:shadow-[0_0_0_1px_rgb(0_0_0_/_0.32)]">
          <div className={cn(RIB, "left-0 rounded-l-[4px]")} />
          <div className={cn(RIB, "right-0 rounded-r-[4px]")} />
          <div className="absolute inset-x-[10px] inset-y-0 overflow-hidden bg-linear-to-b from-muted-foreground/40 via-card via-45% to-muted-foreground/45 shadow-[0_0_3px_color-mix(in_oklab,var(--foreground)_55%,transparent)] dark:from-[#1e1b22] dark:via-[#121116] dark:to-[#0c0b0e] dark:shadow-[0_0_3px_rgb(0_0_0_/_0.5)]">
            <div className={cn("absolute inset-x-0 top-1/2 -mt-[114px]", STEP)}>
              <Reel selected={quantity} />
            </div>
            <span className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_15%,transparent),transparent_25%,transparent_70%,color-mix(in_oklab,var(--foreground)_22%,transparent))] shadow-[inset_0_2px_3px_color-mix(in_oklab,var(--card)_65%,transparent),inset_0_-2px_3px_color-mix(in_oklab,var(--foreground)_16%,transparent)] dark:bg-[linear-gradient(to_bottom,rgb(0_0_0_/_0.2),transparent_25%,transparent_70%,rgb(0_0_0_/_0.32))] dark:shadow-[inset_0_2px_3px_rgb(0_0_0_/_0.22),inset_0_-2px_3px_rgb(0_0_0_/_0.3)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function RollerStepper({
  value,
  defaultValue = 2,
  onValueChange,
  className,
  disabled = false,
}: {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  className?: string;
  disabled?: boolean;
}) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;

  function set(next: number) {
    const clamped = Math.max(1, Math.min(MAX, next));
    if (!disabled && clamped !== current) {
      playSound("select", { emphasis: "subtle", direction: clamped > current ? "forward" : "back" });
      if (value === undefined) setInner(clamped);
      onValueChange?.(clamped);
    }
  }

  return (
    <div
      className={cn(ROOT, className)}
      data-value={current}
      onKeyDown={(event) => {
        const next = ({ ArrowUp: current + 1, ArrowDown: current - 1, Home: 1, End: MAX } as Record<string, number>)[event.key];
        if (next !== undefined) {
          event.preventDefault();
          set(next);
        }
      }}
    >
      <div
        role="spinbutton"
        aria-label="Quantity"
        aria-valuemin={1}
        aria-valuemax={MAX}
        aria-valuenow={current}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        className="group/control relative h-[72px] w-[108px] shrink-0 rounded-[10px] outline-none"
      >
        <Window quantity={current} />
      </div>

      <div className="relative z-20 flex h-[88px] w-[52px] flex-col rounded-[7px] border border-card/60 bg-linear-to-b from-card/80 via-muted/80 to-card/75 shadow-[0_1px_1px_var(--card),inset_0_1px_1px_var(--card)]">
        <button type="button" className={BUTTON} aria-label="Increase quantity" aria-disabled={disabled || current === MAX} onClick={() => set(current + 1)}>
          <Arrow />
        </button>
        <span className="pointer-events-none absolute inset-x-3 top-1/2 h-px bg-foreground/10 shadow-[0_1px_0_var(--card)]" />
        <button type="button" className={BUTTON} aria-label="Decrease quantity" aria-disabled={disabled || current === 1} onClick={() => set(current - 1)}>
          <Arrow down />
        </button>
      </div>
    </div>
  );
}

export function RollerStepperDemo({ showcase = false }: { showcase?: boolean }) {
  const [value, setValue] = useState(2);
  const [added, setAdded] = useState<number | null>(null);

  const pill = (
    <div className={PILL}>
      <RollerStepper value={value} onValueChange={setValue} />
      <button
        type="button"
        data-cuelume-tap=""
        onClick={() => setAdded(value)}
        className="relative z-20 -mr-3 flex h-[76px] flex-1 touch-manipulation items-center justify-center rounded-full text-[26px] font-medium whitespace-nowrap text-foreground/75 transition-[color,transform] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-95 motion-reduce:transition-none"
      >
        Add To Cart
      </button>
    </div>
  );

  return (
    <section className="flex h-full w-full flex-col items-center" aria-label="Roller stepper demo">
      {showcase ? (
        <div className="relative grid h-full w-full place-items-center overflow-hidden [container-type:inline-size]">
          <div className="absolute top-1/2 left-1/2 w-[448px] origin-left -translate-x-[92px] -translate-y-1/2 scale-[min(.9,calc(100cqw/500px))]">{pill}</div>
          <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[28%] bg-linear-to-l from-muted via-muted/80 to-transparent" />
        </div>
      ) : (
        <div className="[container-type:inline-size] grid h-[480px] w-full grid-cols-1 place-items-center overflow-hidden">
          <div className="relative w-[448px] origin-center scale-[min(1,calc(100cqw/480px))]">{pill}</div>
        </div>
      )}
      <p className={cn("h-5 text-center text-sm text-muted-foreground", showcase ? "hidden" : "-mt-3")} role="status" aria-live="polite">
        <span className="sr-only">{added === null ? "" : `Added ${added} ${added === 1 ? "item" : "items"} to your demo cart.`}</span>
      </p>
    </section>
  );
}

export function RollerStepperPreview() {
  return (
    <div className="[container-type:inline-size] absolute inset-0 grid grid-cols-1 place-items-center overflow-hidden bg-border" aria-hidden="true">
      <div className="origin-center scale-[min(.72,calc(100cqw/500px))]">
        <div className={PILL}>
          <div className={ROOT} data-value="2">
            <div className="relative h-[72px] w-[108px] shrink-0">
              <Window quantity={2} />
            </div>
            <div className="relative z-20 flex h-[72px] w-[52px] flex-col rounded-[7px] border border-card/60 bg-card/70">
              <span className={BUTTON}>
                <Arrow />
              </span>
              <span className={BUTTON}>
                <Arrow down />
              </span>
            </div>
          </div>
          <span className="relative z-20 text-[26px] font-medium whitespace-nowrap text-foreground/75">Add To Cart</span>
        </div>
      </div>
    </div>
  );
}
