import { travelPhotos } from "@/data/site";
import { DraggableCardBody, DraggableCardContainer } from "./ui/draggable-card";

const LAYOUT = [
  { rotate: -8, offsetY: 22, width: 162 },
  { rotate: 5, offsetY: 46, width: 146 },
  { rotate: -3, offsetY: 4, width: 180 },
  { rotate: 6, offsetY: 52, width: 154 },
  { rotate: -6, offsetY: 14, width: 170 },
] as const;

/**
 * the travel photo collage on /about — a two-column photo grid on phones and
 * tablets, and five draggable, overlapping polaroids from lg upwards.
 */
export function Collage() {
  return (
    <DraggableCardContainer className="my-10 grid grid-cols-2 gap-4 lg:flex lg:flex-nowrap lg:items-center lg:justify-center lg:gap-0">
      {travelPhotos.map((photo, i) => {
        const cfg = LAYOUT[i % LAYOUT.length];
        return (
          <DraggableCardBody
            key={`${photo.label}-${i}`}
            rotate={cfg.rotate}
            offsetY={cfg.offsetY}
            style={{ "--w": `${cfg.width}px` } as React.CSSProperties}
            className={[
              "w-full lg:w-[var(--w)]",
              i > 0 ? "lg:-ms-8" : "",
              i === travelPhotos.length - 1
                ? "max-lg:col-span-2 max-lg:mx-auto max-lg:w-1/2"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img
                src={photo.src}
                alt=""
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p className="mt-4 text-center text-base font-bold text-neutral-700">
              {photo.label}
            </p>
          </DraggableCardBody>
        );
      })}
    </DraggableCardContainer>
  );
}
