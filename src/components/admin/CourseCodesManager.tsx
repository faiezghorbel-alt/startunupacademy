import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, KeyRound, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { CODE_FORMATS, CodeFormat, PROTECTED_COURSES, ProtectedCourse, formatOfCode, generateCode } from "@/lib/courseAccess";

interface CodeRow {
  id: string;
  key_code: string;
  content_slug: string;
  content_name: string;
  is_active: boolean;
  expires_at: string | null;
}

const QUERY_KEY = ["course-codes"];
const expired = (row: CodeRow) => !!row.expires_at && new Date(row.expires_at) < new Date();
const usable = (row: CodeRow) => row.is_active && !expired(row);
const formatLabel = (code: string) => CODE_FORMATS.find((f) => f.id === formatOfCode(code))!.label;

/** Admin list of the course access codes. The database only returns them to a signed-in administrator. */
const CourseCodesManager = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [target, setTarget] = useState<ProtectedCourse | null>(null);
  const [format, setFormat] = useState<CodeFormat>("mixed");
  const [group, setGroup] = useState("");
  const [until, setUntil] = useState("");
  const [replace, setReplace] = useState(false);

  const codes = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("license_keys")
        .select("id, key_code, content_slug, content_name, is_active, expires_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as CodeRow[];
    },
  });

  const fail = () => toast({ title: "Action impossible", description: "Vérifiez votre connexion, puis réessayez.", variant: "destructive" });
  const refresh = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  const create = useMutation({
    mutationFn: async (course: ProtectedCourse) => {
      const older = (codes.data ?? []).filter((r) => r.content_slug === course.slug && r.is_active).map((r) => r.id);
      const { error } = await supabase.from("license_keys").insert({
        key_code: generateCode(format, course.prefix),
        content_slug: course.slug,
        content_name: group.trim() ? `${course.title} · ${group.trim()}` : course.title,
        // The code stays valid through the whole chosen day.
        expires_at: until ? new Date(`${until}T23:59:59`).toISOString() : null,
      });
      if (error) throw error;
      if (replace && older.length) {
        const { error: offError } = await supabase.from("license_keys").update({ is_active: false }).in("id", older);
        if (offError) throw offError;
      }
    },
    onSuccess: () => {
      setTarget(null);
      toast({ title: "Code créé" });
    },
    onError: fail,
    onSettled: refresh,
  });

  const toggle = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      const { error } = await supabase.from("license_keys").update({ is_active: active }).eq("id", id);
      if (error) throw error;
    },
    onError: fail,
    onSettled: refresh,
  });

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Copié" });
    } catch {
      toast({ title: "Copie impossible", description: "Sélectionnez le code et copiez-le à la main." });
    }
  };

  const openDialog = (course: ProtectedCourse) => {
    setTarget(course);
    setFormat("mixed");
    setGroup("");
    setUntil("");
    setReplace(false);
  };

  const rows = codes.data ?? [];
  const listText = PROTECTED_COURSES.flatMap((c) =>
    rows.filter((r) => r.content_slug === c.slug && usable(r)).map((r) => `${r.content_name} : ${r.key_code}`),
  ).join("\n");

  return (
    <Card>
      <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between sm:space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-primary" />
            Codes d'accès aux cours
          </CardTitle>
          <CardDescription>
            Donnez le code d'un cours à vos apprenants. Un code désactivé ou expiré referme le cours. Visible par les administrateurs seulement.
          </CardDescription>
        </div>
        <Button variant="outline" onClick={() => copy(listText)} disabled={!listText}>
          <Copy /> Copier la liste
        </Button>
      </CardHeader>
      <CardContent>
        {codes.isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : codes.isError ? (
          <div className="py-8 text-center">
            <p className="mb-3 text-muted-foreground">Impossible de charger les codes.</p>
            <Button variant="outline" onClick={() => codes.refetch()}>Réessayer</Button>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {PROTECTED_COURSES.map((course) => {
              const mine = rows.filter((r) => r.content_slug === course.slug);
              return (
                <li key={course.slug} className="py-4" data-testid={`codes-${course.slug}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-foreground">{course.title}</h3>
                    <Button variant="ghost" size="sm" onClick={() => openDialog(course)} aria-label={`Nouveau code : ${course.title}`}>
                      <Plus /> Nouveau code
                    </Button>
                  </div>
                  {!mine.some(usable) && <p className="text-sm text-destructive">Aucun code actif : ce cours est fermé aux apprenants.</p>}
                  <ul className="mt-2 space-y-2">
                    {mine.map((row) => (
                      <li key={row.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-muted/50 px-3 py-2">
                        <code dir="ltr" className={`select-all font-mono text-base ${usable(row) ? "text-foreground" : "text-muted-foreground line-through"}`}>{row.key_code}</code>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => copy(row.key_code)} aria-label={`Copier le code ${row.key_code}`}>
                          <Copy />
                        </Button>
                        <Badge variant="outline">{formatLabel(row.key_code)}</Badge>
                        {row.content_name !== course.title && <span className="text-sm text-muted-foreground">{row.content_name.replace(`${course.title} · `, "")}</span>}
                        {row.expires_at && (
                          <span className="text-sm text-muted-foreground">
                            {expired(row) ? "Expiré le" : "Jusqu'au"} {new Date(row.expires_at).toLocaleDateString("fr-FR")}
                          </span>
                        )}
                        <label className="ms-auto flex items-center gap-2 text-sm text-muted-foreground">
                          {row.is_active ? "Actif" : "Désactivé"}
                          <Switch
                            checked={row.is_active}
                            disabled={toggle.isPending}
                            onCheckedChange={(active) => toggle.mutate({ id: row.id, active })}
                            aria-label={`Activer le code ${row.key_code}`}
                          />
                        </label>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <Dialog open={!!target} onOpenChange={(open) => !open && setTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouveau code : {target?.title}</DialogTitle>
            <DialogDescription>Choisissez sa forme. Le groupe et la date de fin sont facultatifs.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="code-format">Forme du code</Label>
              <Select value={format} onValueChange={(v) => setFormat(v as CodeFormat)}>
                <SelectTrigger id="code-format"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CODE_FORMATS.map((f) => <SelectItem key={f.id} value={f.id}>{f.label} ({f.example})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="code-group">Groupe ou classe</Label>
              <Input id="code-group" value={group} maxLength={60} onChange={(e) => setGroup(e.target.value)} placeholder="Ex. : Master 1, promotion 2027" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="code-until">Valable jusqu'au</Label>
              <Input id="code-until" type="date" value={until} onChange={(e) => setUntil(e.target.value)} />
            </div>
            <label className="flex items-center gap-3 text-sm text-foreground">
              <Switch checked={replace} onCheckedChange={setReplace} />
              Désactiver les anciens codes de ce cours
            </label>
          </div>
          <DialogFooter>
            <Button onClick={() => target && create.mutate(target)} disabled={create.isPending}>
              {create.isPending && <Loader2 className="animate-spin" />}
              Créer le code
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default CourseCodesManager;
