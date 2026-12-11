import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Briefcase, GraduationCap, Network, Rocket, Plus, Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLE_LABELS, RoleType } from "@/hooks/useUserRoles";

const ICONS: Record<RoleType, any> = {
  startuper: Rocket,
  mentor: GraduationCap,
  investor: Briefcase,
  incubator: Network,
};

interface Props {
  roles: { role_type: RoleType; is_primary: boolean }[];
  activeRole: RoleType | null;
  onChange: (r: RoleType) => void;
}

const RoleSwitcher = ({ roles, activeRole, onChange }: Props) => {
  const { t } = useTranslation();
  const roleLabel = (r: RoleType) => t(`missionControl.roles.${r}`, ROLE_LABELS[r]);
  const Active = activeRole ? ICONS[activeRole] : Rocket;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 h-9">
          <Active className="h-4 w-4 text-primary" />
          <span className="font-medium">{activeRole ? roleLabel(activeRole) : t("missionControl.roles.choose", "Choisir un rôle")}</span>
          {roles.length > 1 && <Badge variant="secondary" className="text-xs h-5 px-1.5">{roles.length}</Badge>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>{t("missionControl.roles.mine", "Mes casquettes")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.length === 0 && (
          <div className="px-2 py-3 text-xs text-muted-foreground">
            {t("missionControl.roles.none", "Aucun rôle configuré. Ajoutez-en un pour personnaliser votre dashboard.")}
          </div>
        )}
        {roles.map(r => {
          const Icon = ICONS[r.role_type];
          const isActive = r.role_type === activeRole;
          return (
            <DropdownMenuItem
              key={r.role_type}
              onClick={() => onChange(r.role_type)}
              className="gap-2 cursor-pointer"
            >
              <Icon className="h-4 w-4 text-primary" />
              <span className="flex-1">{roleLabel(r.role_type)}</span>
              {r.is_primary && <Crown className="h-3 w-3 text-status-warning" />}
              {isActive && <Check className="h-4 w-4 text-status-success" />}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/profil/roles" className="gap-2 cursor-pointer">
            <Plus className="h-4 w-4" />
            <span>{t("missionControl.roles.manage", "Gérer mes rôles")}</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default RoleSwitcher;
