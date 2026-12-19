import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Clock, ShieldAlert, UserPlus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AccompanistRole, RoleViewAccess } from "@/lib/accompanistCockpit";

const ICON = { pending: Clock, rejected: ShieldAlert, missing: UserPlus } as const;

/** Shown instead of a mentor, investor or incubator view while that role is not validated by an administrator. */
export default function RoleValidationNotice({ role, access }: { role: AccompanistRole; access: Exclude<RoleViewAccess, "open"> }) {
  const { t } = useTranslation();
  const Icon = ICON[access];
  const roleLabel = t(`missionControl.roles.${role}`);
  return (
    <Card className="mx-auto max-w-xl p-6 text-center space-y-4" data-testid="role-validation-notice" data-access={access}>
      <Icon className={`mx-auto h-10 w-10 ${access === "rejected" ? "text-status-danger" : access === "pending" ? "text-status-warning" : "text-primary"}`} />
      <h1 className="text-xl font-bold">{t(`missionControl.roleGate.${access}Title`, { role: roleLabel })}</h1>
      <p className="text-sm text-muted-foreground">{t(`missionControl.roleGate.${access}Text`, { role: roleLabel })}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button asChild className="min-h-11"><Link to="/profil/roles">{t("missionControl.roles.manage")}</Link></Button>
        <Button asChild variant="outline" className="min-h-11"><Link to="/mission-control?role=startuper">{t("missionControl.roleGate.founderView")}</Link></Button>
      </div>
    </Card>
  );
}
