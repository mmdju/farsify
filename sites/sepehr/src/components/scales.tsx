import { cn } from "@/lib/cn";
import { StackItem } from "./stack-item";

/** a horizontal stack of overlapping technology chips */
export function Scales({
  stack,
  className,
}: {
  stack: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("mt-2 flex max-w-[14rem] flex-wrap gap-1", className)}>
      {stack.map((name, i) => (
        <StackItem
          key={name}
          name={name}
          className={cn(i > 0 && "-ms-3")}
        />
      ))}
    </div>
  );
}
