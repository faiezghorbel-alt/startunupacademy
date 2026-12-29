import { ArrowRight, Check, RefreshCcw } from "lucide-react";
import type { Diagram } from "@/lib/course";
import { cn } from "@/lib/utils";

const CourseDiagram = ({ diagram }: { diagram: Diagram }) => {
  if (diagram.type === "compare") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {[diagram.left, diagram.right].map((side, i) => (
          <div
            key={side.title}
            className={cn("rounded-xl border p-5", i === 1 ? "bg-card pole-line-academy" : "border-dashed bg-muted/40")}
          >
            <h4 className="mb-3 font-semibold">{side.title}</h4>
            <ul className="space-y-2 text-sm">
              {side.items.map((item) => (
                <li key={item} className="flex gap-2">
                  {i === 1 ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pole-academy" />
                  ) : (
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  )}
                  <span className={i === 1 ? undefined : "text-muted-foreground"}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card p-5">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {diagram.nodes.map((node, i) => (
          <li key={node} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <span className="w-full rounded-lg border border-pole-academy/30 bg-pole-academy/10 px-3 py-3 text-center text-sm font-medium md:flex-1">
              {node}
            </span>
            {i < diagram.nodes.length - 1 && (
              <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-muted-foreground md:rotate-0 md:rtl:rotate-180" />
            )}
          </li>
        ))}
      </ol>
      {diagram.loop && (
        <p className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <RefreshCcw className="h-4 w-4" /> {diagram.loop}
        </p>
      )}
    </div>
  );
};

export default CourseDiagram;
