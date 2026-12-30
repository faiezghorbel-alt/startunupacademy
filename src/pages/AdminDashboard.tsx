import { useState, useEffect, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { 
  Shield, Key, Users, LayoutDashboard, LogOut, 
  Home, Settings, BarChart3, Loader2, Crown,
  UserCheck, UserX, ChevronDown, Search, ShieldCheck,
  Briefcase, Kanban, PieChart, MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import AdminProjectsList from "@/components/admin/AdminProjectsList";
import AdminOverviewDashboard from "@/components/admin/AdminOverviewDashboard";
import Logo from "@/components/Logo";
import StrategicAccessManager from "@/components/admin/StrategicAccessManager";
import AccountsManager from "@/components/admin/AccountsManager";
import FundingProgramsManager from "@/components/admin/FundingProgramsManager";
import ApplicationsPipeline from "@/components/admin/ApplicationsPipeline";
import CohortAnalytics from "@/components/admin/CohortAnalytics";
import MarketplaceAdmin from "@/components/marketplace/MarketplaceAdmin";
import DealsPipeline from "@/components/deal-room/DealsPipeline";

function AdminDealRoomTab() {
  const [uid, setUid] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUid(data.user?.id ?? null));
  }, []);
  if (!uid) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  return <DealsPipeline userId={uid} />;
}
import LegalVerificationPanel from "@/components/admin/LegalVerificationPanel";
import RegionalEquityDashboard from "@/components/admin/RegionalEquityDashboard";
import RoleRequestsManager from "@/components/admin/RoleRequestsManager";
import CourseCodesManager from "@/components/admin/CourseCodesManager";
import PartnersAdminManager from "@/components/admin/PartnersAdminManager";
import PlatformBIDashboard from "@/components/admin/PlatformBIDashboard";
import { LineChart as LineChartIcon, Layers, BadgeCheck } from "lucide-react";
import RegionalLabelMap from "@/components/admin/RegionalLabelMap";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";

const StrategicPolePage = lazy(() => import("@/pages/StrategicPolePage"));

/** Lateral navigation of the Ecosystem & Governance BI cockpit: 3 areas, every former tab kept. */
const ADMIN_NAV = [
  {
    label: "Vue d'ensemble & Équité Régionale",
    items: [
      { id: "overview", label: "Vue d'ensemble", icon: LayoutDashboard },
      { id: "regional", label: "Équité régionale", icon: MapPin },
      { id: "bi", label: "BI plateforme", icon: LineChartIcon },
      { id: "cohort", label: "Cohortes", icon: PieChart },
      { id: "projects", label: "Projets", icon: BarChart3 },
      { id: "strategic", label: "Pôle Stratégique", icon: Layers },
    ],
  },
  {
    label: "Programmes & Partenaires",
    items: [
      { id: "programs", label: "Programmes de financement", icon: Briefcase },
      { id: "pipeline", label: "Candidatures", icon: Kanban },
      { id: "partners", label: "Partenaires", icon: Users },
      { id: "access", label: "Accès Pôle Stratégique", icon: ShieldCheck },
      { id: "dealroom", label: "Deal Room", icon: Shield },
    ],
  },
  {
    label: "Conformité & Comptes",
    items: [
      { id: "legal", label: "Vérification Startup Act", icon: ShieldCheck },
      { id: "codes", label: "Codes d'accès aux cours", icon: Key },
      { id: "accounts", label: "Comptes", icon: Crown },
      { id: "users", label: "Utilisateurs & rôles", icon: UserCheck },
      { id: "role-requests", label: "Rôles à valider", icon: BadgeCheck },
      { id: "marketplace", label: "Marketplace", icon: Home },
    ],
  },
];
const ADMIN_SECTIONS = ADMIN_NAV.flatMap((g) => g.items.map((i) => i.id));



interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  role: 'admin' | 'user';
}

const AdminDashboard = () => {
  const [params, setParams] = useSearchParams();
  const requestedSection = params.get("section") || "";
  const activeTab = ADMIN_SECTIONS.includes(requestedSection) ? requestedSection : "overview";
  const setActiveTab = (section: string) =>
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set("section", section);
      return p;
    });
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingRole, setUpdatingRole] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/admin/auth");
        return;
      }

      setUserEmail(session.user.email || "");

      const { data: roleData } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin')
        .single();

      if (!roleData) {
        toast({
          title: "Accès refusé",
          description: "Vous n'avez pas les droits administrateur",
          variant: "destructive",
        });
        await supabase.auth.signOut();
        navigate("/admin/auth");
        return;
      }

      setIsAdmin(true);
      fetchUsers();
    } catch (error) {
      navigate("/admin/auth");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*');

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from('user_roles')
        .select('*');

      if (rolesError) throw rolesError;

      const usersWithRoles: UserProfile[] = (profiles || []).map(profile => {
        const userRole = roles?.find(r => r.user_id === profile.user_id);
        return {
          ...profile,
          role: (userRole?.role as 'admin' | 'user') || 'user',
        };
      });

      setUsers(usersWithRoles);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les utilisateurs",
        variant: "destructive",
      });
    } finally {
      setUsersLoading(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: 'admin' | 'user') => {
    try {
      setUpdatingRole(userId);
      
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);

      if (error) throw error;

      setUsers(prev =>
        prev.map(u =>
          u.user_id === userId ? { ...u, role: newRole } : u
        )
      );

      toast({
        title: "Rôle mis à jour",
        description: `L'utilisateur est maintenant ${newRole === 'admin' ? 'administrateur' : 'utilisateur'}`,
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le rôle",
        variant: "destructive",
      });
    } finally {
      setUpdatingRole(null);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Déconnexion",
      description: "Vous avez été déconnecté",
    });
    navigate("/admin/auth");
  };

  const filteredUsers = users.filter(
    u =>
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.user_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const userStats = {
    total: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    users: users.filter(u => u.role === 'user').length,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Logo alt="StarTunUp Academy" className="h-8 w-auto" />
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2 text-amber-500">
              <Shield className="h-5 w-5" />
              <span className="font-semibold hidden md:inline">Ecosystem & Governance BI</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">{userEmail}</span>
            <Button variant="outline" size="sm" asChild>
              <Link to="/" aria-label="Site">
                <Home className="h-4 w-4 sm:me-2" />
                <span className="hidden sm:inline">Site</span>
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} aria-label="Déconnexion">
              <LogOut className="h-4 w-4 sm:me-2" />
              <span className="hidden sm:inline">Déconnexion</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-primary">Ecosystem & Governance BI</h1>
              <p className="text-muted-foreground">
                Pilotage de l'écosystème, des programmes et de la conformité
              </p>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
            {/* Lateral navigation (a select on small screens) */}
            <div className="lg:hidden">
              <Select value={activeTab} onValueChange={setActiveTab}>
                <SelectTrigger className="min-h-11" aria-label="Rubrique"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ADMIN_NAV.map((group) => (
                    <SelectGroup key={group.label}>
                      <SelectLabel>{group.label}</SelectLabel>
                      {group.items.map((item) => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <nav aria-label="Rubriques d'administration" className="hidden lg:block self-start sticky top-20 rounded-lg border border-border/60 bg-card p-3 space-y-4">
              {ADMIN_NAV.map((group) => (
                <div key={group.label}>
                  <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</p>
                  <ul className="space-y-0.5">
                    {group.items.map((item) => {
                      const on = item.id === activeTab;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setActiveTab(item.id)}
                            aria-current={on ? "page" : undefined}
                            className={`flex w-full min-h-10 items-center gap-2 rounded-md border-s-2 px-2 text-start text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${on ? "border-cta bg-accent font-semibold text-foreground" : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                          >
                            <item.icon className="h-4 w-4 shrink-0" />
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="min-w-0 space-y-6">
            <TabsContent value="strategic">
              <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}>
                <StrategicPolePage embedded />
              </Suspense>
            </TabsContent>

            <TabsContent value="bi">
              <PlatformBIDashboard />
            </TabsContent>

            <TabsContent value="marketplace">
              <MarketplaceAdmin />
            </TabsContent>

            <TabsContent value="dealroom">
              <AdminDealRoomTab />
            </TabsContent>


            <TabsContent value="cohort">
              <CohortAnalytics />
            </TabsContent>

            <TabsContent value="programs">
              <FundingProgramsManager />
            </TabsContent>

            <TabsContent value="pipeline">
              <ApplicationsPipeline />
            </TabsContent>

            <TabsContent value="legal">
              <LegalVerificationPanel />
            </TabsContent>

            <TabsContent value="regional">
              <RegionalEquityDashboard />
            </TabsContent>

            <TabsContent value="partners">
              <PartnersAdminManager />
            </TabsContent>



            <TabsContent value="role-requests">
              <RoleRequestsManager />
            </TabsContent>

            <TabsContent value="codes">
              <CourseCodesManager />
            </TabsContent>

            <TabsContent value="accounts">
              <AccountsManager />
            </TabsContent>

            <TabsContent value="overview" className="space-y-6">
              <RegionalLabelMap />
              <AdminOverviewDashboard onNavigateTab={setActiveTab} />
            </TabsContent>

            <TabsContent value="access">
              <StrategicAccessManager />
            </TabsContent>

            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Gestion des Utilisateurs
                      </CardTitle>
                      <CardDescription>
                        Gérez les utilisateurs et leurs rôles
                      </CardDescription>
                    </div>
                    <div className="relative w-full md:w-64">
                      <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Rechercher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="ps-10"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {usersLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  ) : (
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Utilisateur</TableHead>
                            <TableHead>ID</TableHead>
                            <TableHead>Date d'inscription</TableHead>
                            <TableHead>Rôle</TableHead>
                            <TableHead className="text-end">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredUsers.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                Aucun utilisateur trouvé
                              </TableCell>
                            </TableRow>
                          ) : (
                            filteredUsers.map((u) => (
                              <TableRow key={u.id}>
                                <TableCell>
                                  <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                      <AvatarImage src={u.avatar_url || undefined} />
                                      <AvatarFallback className="bg-primary/10 text-primary">
                                        {u.full_name?.charAt(0) || 'U'}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">
                                      {u.full_name || 'Sans nom'}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell className="font-mono text-xs text-muted-foreground">
                                  {u.user_id.slice(0, 8)}...
                                </TableCell>
                                <TableCell className="text-muted-foreground">
                                  {new Date(u.created_at || '').toLocaleDateString('fr-FR')}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant={u.role === 'admin' ? 'default' : 'secondary'}
                                    className={u.role === 'admin' ? 'bg-amber-500' : ''}
                                  >
                                    {u.role === 'admin' ? (
                                      <Crown className="h-3 w-3 me-1" />
                                    ) : (
                                      <UserCheck className="h-3 w-3 me-1" />
                                    )}
                                    {u.role === 'admin' ? 'Admin' : 'Utilisateur'}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-end">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        disabled={updatingRole === u.user_id}
                                      >
                                        {updatingRole === u.user_id ? (
                                          <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                          <>
                                            Modifier
                                            <ChevronDown className="ms-2 h-4 w-4" />
                                          </>
                                        )}
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem
                                        onClick={() => updateUserRole(u.user_id, 'admin')}
                                        disabled={u.role === 'admin'}
                                      >
                                        <Crown className="me-2 h-4 w-4 text-amber-500" />
                                        Promouvoir Admin
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() => updateUserRole(u.user_id, 'user')}
                                        disabled={u.role === 'user'}
                                      >
                                        <UserX className="me-2 h-4 w-4" />
                                        Rétrograder Utilisateur
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects">
              <AdminProjectsList />
            </TabsContent>
          </Tabs>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;
