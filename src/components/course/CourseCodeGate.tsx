import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { KeyRound, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RouteSkeleton from "@/components/RouteSkeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { ProtectedCourse, courseForPath, normalizeCode, rememberCode, storedCodes } from "@/lib/courseAccess";

type Verdict = { is_valid: boolean; reason: string };

const checkCode = async (code: string, slug: string): Promise<Verdict> => {
  const { data, error } = await supabase.rpc("validate_license_key", { _key_code: code, _content_slug: slug });
  if (error) throw error;
  return data as unknown as Verdict;
};

const reasonKey = (reason?: string) =>
  reason === "expired" ? "courseGate.expired" : reason === "max_uses_reached" ? "courseGate.used" : "courseGate.invalid";

const Gate = ({ course }: { course: ProtectedCourse }) => {
  const { t } = useTranslation();
  const { user, loading } = useAuth();
  const [code, setCode] = useState(() => storedCodes()[course.slug] ?? "");
  const [typed, setTyped] = useState("");

  // The administrator manages the codes and reads every course without one.
  const admin = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user!.id).eq("role", "admin");
      if (error) throw error;
      return data.length > 0;
    },
  });

  // Re-checked on each visit, so a disabled or expired code closes the course.
  const saved = useQuery({
    queryKey: ["course-code", course.slug, code],
    enabled: !!code,
    queryFn: () => checkCode(code, course.slug),
    networkMode: "always",
    retry: 1,
    staleTime: 60_000,
  });

  const submit = useMutation({
    networkMode: "always",
    mutationFn: async (value: string) => ({ value, verdict: await checkCode(value, course.slug) }),
    onSuccess: ({ value, verdict }) => {
      if (!verdict.is_valid) return;
      rememberCode(course.slug, value);
      setCode(value);
    },
  });

  // A code accepted earlier keeps working offline: only a clear refusal closes the course.
  const unlocked = admin.data === true || saved.data?.is_valid === true || (!!code && saved.isError && !saved.data);
  if (unlocked) return <Outlet />;
  if (loading || (user && admin.isLoading) || (code && saved.isLoading)) return <RouteSkeleton />;

  const refused = submit.data && !submit.data.verdict.is_valid ? submit.data.verdict.reason : undefined;
  const revoked = !submit.data && saved.data && !saved.data.is_valid ? saved.data.reason : undefined;
  const message = submit.isError ? t("courseGate.offline") : refused ? t(reasonKey(refused)) : revoked ? t("courseGate.revoked") : "";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container flex flex-1 items-center justify-center py-12">
        <section className="w-full max-w-md rounded-3xl border border-border bg-card p-6 text-center shadow-card sm:p-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
            <KeyRound className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-2xl font-semibold text-foreground">{course.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{t("courseGate.intro")}</p>
          <form
            className="mt-6 space-y-3 text-start"
            onSubmit={(e) => {
              e.preventDefault();
              if (typed.trim()) submit.mutate(normalizeCode(typed));
            }}
          >
            <Label htmlFor="course-code">{t("courseGate.label")}</Label>
            <Input
              id="course-code"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={50}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="h-12 text-center font-mono text-lg uppercase tracking-wider"
              aria-invalid={!!message}
              aria-describedby="course-code-message"
            />
            <p id="course-code-message" role="alert" className="min-h-5 text-sm text-destructive">
              {message}
            </p>
            <Button type="submit" size="lg" className="w-full" disabled={!typed.trim() || submit.isPending}>
              {submit.isPending && <Loader2 className="animate-spin" />}
              {t("courseGate.unlock")}
            </Button>
          </form>
          <Link to="/formations" className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline">
            {t("courseGate.back")}
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
};

/** Layout route around every course page: nothing of the course is loaded until a valid code is given. */
const CourseCodeGate = () => {
  const course = courseForPath(useLocation().pathname);
  return course ? <Gate key={course.slug} course={course} /> : <Outlet />;
};

export default CourseCodeGate;
