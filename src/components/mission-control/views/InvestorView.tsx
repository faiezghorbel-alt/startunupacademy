import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { AlarmClock, Briefcase, Building2, FileSignature, FileText, Heart, Lightbulb, ListChecks, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { INTEREST_STATUSES, dateLocale, interestsByStatus, investorTodo, openPublicDeals, raisedPercent } from "@/lib/accompanistCockpit";
import { EmptyState, Indicators, Shortcuts, TodoBlock, ViewError } from "./ViewParts";

/** Investor view: public deals, the investor's own interests and NDAs, approved startups. */
const InvestorView = ({ userId }: { userId: string }) => {
  const { t, i18n } = useTranslation();
  const locale = dateLocale(i18n.language);
  const v = (key: string, opts?: Record<string, unknown>) => t(`missionControl.views.${key}`, opts) as string;
  const money = (n: unknown) => v("common.tnd", { amount: (Number(n) || 0).toLocaleString(locale) });

  const query = useQuery({
    queryKey: ["accompanist", "investor-view", userId],
    queryFn: async () => {
      const [deals, interests, ndas, startups] = await Promise.all([
        supabase.from("deal_room_deals").select("id, title, round_type, amount_target_tnd, amount_raised_tnd, status, is_public, nda_required, deadline, created_at").eq("is_public", true).order("created_at", { ascending: false }),
        supabase.from("deal_room_investor_interests").select("deal_id, status, nda_signed_at").eq("investor_user_id", userId),
        supabase.from("deal_room_nda_acceptances").select("id", { count: "exact", head: true }).eq("user_id", userId),
        supabase.from("marketplace_startups").select("id", { count: "exact", head: true }).eq("is_approved", true),
      ]);
      const failed = deals.error || interests.error || ndas.error || startups.error;
      if (failed) throw failed;
      return { deals: deals.data || [], interests: interests.data || [], docNdas: ndas.count || 0, startups: startups.count || 0 };
    },
  });

  if (query.isError) return <ViewError />;

  const deals = query.data?.deals || [];
  const interests = query.data?.interests || [];
  const byStatus = interestsByStatus(interests);
  const dealNdas = interests.filter((i) => i.nda_signed_at).length;
  const docNdas = query.data?.docNdas || 0;
  const todo = investorTodo(deals, interests);
  const latest = deals.slice(0, 5);
  const interestDetail = interests.length
    ? INTEREST_STATUSES.filter((s) => byStatus[s] > 0).map((s) => `${byStatus[s]} ${v(`investor.interest.${s}`)}`).join(" · ")
    : v("investor.kpiInterestsNone");

  return (
    <div className="space-y-6" data-testid="investor-view">
      <Indicators
        loading={query.isLoading}
        items={[
          { id: "deals", label: v("investor.kpiDeals"), value: openPublicDeals(deals).length, detail: v("investor.kpiDealsSub"), icon: Briefcase },
          { id: "interests", label: v("investor.kpiInterests"), value: interests.length, detail: interestDetail, icon: Heart },
          { id: "nda", label: v("investor.kpiNda"), value: dealNdas + docNdas, detail: v("investor.kpiNdaSub", { deals: dealNdas, docs: docNdas }), icon: FileSignature },
          { id: "startups", label: v("investor.kpiStartups"), value: query.data?.startups ?? 0, detail: v("investor.kpiStartupsSub"), icon: Building2 },
        ]}
      />

      <TodoBlock
        icon={ListChecks}
        description={v("investor.todoDesc")}
        count={todo.length}
        loading={query.isLoading}
        empty={v("investor.empty")}
        emptyAction={{ label: v("investor.emptyAction"), to: "/deal-room" }}
      >
        <ul className="divide-y">
          {todo.map((item) => (
            <li key={`${item.kind}-${item.deal.id}`} className="flex flex-wrap items-center gap-3 py-3" data-testid={`investor-todo-${item.kind}`}>
              {item.kind === "deadline" ? <AlarmClock className="h-4 w-4 shrink-0 text-status-warning" aria-hidden /> : <FileSignature className="h-4 w-4 shrink-0 text-status-warning" aria-hidden />}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium break-words">{item.deal.title}</p>
                <p className="text-xs text-muted-foreground">
                  {item.kind === "deadline"
                    ? `${v("investor.todoDeadline")} · ${item.days === 0 ? v("common.today") : v("common.inDays", { count: item.days })} · ${new Date(`${item.deal.deadline}T00:00:00`).toLocaleDateString(locale, { dateStyle: "long" })}`
                    : v("investor.todoNda")}
                </p>
              </div>
              <Button asChild size="sm" variant="outline"><Link to="/deal-room">{v("investor.open")}</Link></Button>
            </li>
          ))}
        </ul>
      </TodoBlock>

      <Card data-testid="investor-latest">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4 text-primary" aria-hidden /> {v("investor.latest")}</CardTitle>
          <CardDescription>{v("investor.latestDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          {!query.isLoading && latest.length === 0 ? (
            <EmptyState text={v("investor.latestEmpty")} action={{ label: v("investor.latestEmptyAction"), to: "/marketplace" }} />
          ) : (
            <ul className="divide-y">
              {latest.map((d) => {
                const pct = raisedPercent(d);
                return (
                  <li key={d.id} className="py-3 space-y-2" data-testid="investor-deal">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium break-words">{d.title}</p>
                      <span className="rounded-full border px-2 text-xs text-muted-foreground">{d.round_type}</span>
                    </div>
                    <Progress value={pct} className="h-2" aria-label={v("investor.raisedLabel", { percent: pct })} />
                    <p className="flex flex-wrap justify-between gap-x-4 text-xs text-muted-foreground">
                      <span>{v("investor.raised")} : {money(d.amount_raised_tnd)} ({pct} %)</span>
                      <span>{v("investor.target")} : {money(d.amount_target_tnd)}</span>
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      <Shortcuts
        items={[
          { to: "/communaute/invest", icon: Briefcase, title: v("investor.scInvest"), desc: v("investor.scInvestDesc") },
          { to: "/marketplace", icon: Building2, title: v("investor.scMarket"), desc: v("investor.scMarketDesc") },
          { to: "/deal-room", icon: FileText, title: v("investor.scDealRoom"), desc: v("investor.scDealRoomDesc") },
          { to: "/financement", icon: TrendingUp, title: v("investor.scFunding"), desc: v("investor.scFundingDesc") },
        ]}
      />

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="h-4 w-4 text-primary" aria-hidden /> {v("investor.tips")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
            <li>{v("investor.tip1")}</li>
            <li>{v("investor.tip2")}</li>
            <li>{v("investor.tip3")}</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvestorView;
