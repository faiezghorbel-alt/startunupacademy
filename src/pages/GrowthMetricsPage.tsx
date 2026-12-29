import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import CoursePlayer from "@/components/course/CoursePlayer";
import { Button } from "@/components/ui/button";
import { growthMetricsCourse } from "@/data/courses/growthMetrics";
import { DATA_ROOM, DATA_ROOM_ACCESS, capTableCsv, dataRoomCsv, downloadCsv } from "@/lib/dataRoom";

const GrowthMetricsPage = () => (
  <CoursePlayer
    course={growthMetricsCourse}
    related={{ title: "Calculateur par modèle d’affaires", href: "/formation/scaling-lean" }}
    resources={
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => downloadCsv("data-room-liste.csv", dataRoomCsv())}>
            <Download className="me-2 h-4 w-4" /> Liste de la data room (CSV)
          </Button>
          <Button variant="outline" onClick={() => downloadCsv("cap-table-modele.csv", capTableCsv())}>
            <Download className="me-2 h-4 w-4" /> Modèle de cap table (CSV)
          </Button>
          <Button variant="outline" asChild>
            <Link to="/formation/scaling-lean">Calculateur Scaling Lean</Link>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Les deux fichiers s’importent dans Notion ou Google Sheets. La liste est indicative : demandez à votre investisseur et à votre juriste ce qu’ils attendent.
        </p>
        <details className="rounded-xl border bg-card p-4 text-sm">
          <summary className="cursor-pointer font-semibold">Voir la liste de la data room ({DATA_ROOM.length} documents)</summary>
          {DATA_ROOM_ACCESS.map((access) => (
            <div key={access} className="mt-3">
              <h3 className="font-semibold">{access}</h3>
              <ul className="mt-1 list-disc space-y-1 ps-5">
                {DATA_ROOM.filter((d) => d.access === access).map((d) => (
                  <li key={d.document}>
                    <span className="text-muted-foreground">{d.folder} : </span>
                    {d.document}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </div>
    }
  />
);

export default GrowthMetricsPage;
