import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";
import StartupStageSelector from "@/components/strategic/StartupStageSelector";
import ProjectContextBadge from "@/components/shared/ProjectContextBadge";
import { recommendedTools } from "./navConfig";
import { KindBadge } from "./KindBadge";

interface Props {
  stage: string;
  onStageChange: (stage: string) => void;
}

/** Contextual bar under the header: founder stage, recommended tools, active project. */
const StageContextBar = ({ stage, onStageChange }: Props) => {
  const { t } = useTranslation();
  const tools = recommendedTools(stage);

  return (
    <div className="border-b border-border/60 bg-card/60" data-testid="stage-context-bar">
      <div className="container flex flex-wrap items-center gap-x-4 gap-y-2 py-2">
        <StartupStageSelector compact stage={stage} hasIdea onStageChange={onStageChange} onHasIdeaChange={() => {}} />

        {tools.length > 0 && (
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {t("nav.recommended", "Recommandé")}
            </span>
            {tools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                {tool.kind && <KindBadge kind={tool.kind} />}
                {tool.title}
              </Link>
            ))}
          </div>
        )}

        <div className="ms-auto min-w-0">
          <ProjectContextBadge compact />
        </div>
      </div>
    </div>
  );
};

export default StageContextBar;
