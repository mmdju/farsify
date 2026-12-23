import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * draggable polaroid. It starts at a fixed tilt and straightens while you drag
 * it around the collage.
 *
 * The tilt and the vertical offset live in the `rotate` and `translate` CSS
 * properties, which only apply from `lg` up, so the postcard grid on phones
 * never depends on a JavaScript breakpoint. Motion moves the same custom
 * properties, which leaves its transform free for dragging.
 */
export function DraggableCardBody({
  children,
  className,
  rotate = 0,
  offsetY = 0,
  canDrag = true,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  offsetY?: number;
  canDrag?: boolean;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  /* dragging a photo on a touch screen fights the scroll, so it starts at lg */
  const [dragHere, setDragHere] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDragHere(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const dragging = canDrag && dragHere && !reduce;

  return (
    <motion.div
      drag={dragging}
      dragMomentum={false}
      dragElastic={0.12}
      dragConstraints={{ left: -48, right: 48, top: -48, bottom: 48 }}
      initial={hydrated && !reduce ? { opacity: 0, "--y": `${offsetY + 24}px` } : false}
      whileInView={{ opacity: 1, "--y": `${offsetY}px` }}
      viewport={{ once: true, amount: 0.3 }}
      whileDrag={{ "--r": "0deg", scale: 1.06, zIndex: 40 }}
      whileHover={{ "--r": "0deg", zIndex: 30 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      style={
        {
          touchAction: "pan-y",
          "--r": `${rotate}deg`,
          "--y": `${offsetY}px`,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "polaroid relative bg-white p-2.5 lg:[rotate:var(--r)] lg:[translate:0_var(--y)]",
        dragging && "cursor-grab active:cursor-grabbing",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

export function DraggableCardContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("relative", className)}>{children}</div>;
}
