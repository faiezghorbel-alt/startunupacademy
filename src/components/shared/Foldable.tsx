import { Suspense, useState, type ReactNode } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

/** Collapsible card that mounts its (possibly lazy) content only while open. */
export default function Foldable({ id, title, defaultOpen = false, children }: { id?: string; title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card id={id} className="scroll-mt-24">
        <CollapsibleTrigger asChild>
          <button type="button" className="flex w-full min-h-11 items-center justify-between gap-3 p-4 text-start font-semibold">
            {title}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent>
            {open && (
              <Suspense fallback={<div className="flex justify-center py-10" role="status" aria-label="Chargement"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}>
                {children}
              </Suspense>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
