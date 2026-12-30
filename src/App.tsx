import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import StrategicAccessGate from "./components/strategic/StrategicAccessGate";
import CourseCodeGate from "./components/course/CourseCodeGate";

import CookieConsentBanner from "./components/legal/CookieConsentBanner";
import BottomNav from "./components/BottomNav";
import LanguageSync from "./components/LanguageSync";
import InstallPwaPrompt from "./components/InstallPwaPrompt";

import RouteSkeleton from "./components/RouteSkeleton";
import UnifiedAICopilot from "./components/copilot/UnifiedAICopilot";
import OfflineIndicator from "./components/OfflineIndicator";

// Pages load on demand, so their course and data files are only downloaded when the page opens.
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminAuthPage = lazy(() => import("./pages/AdminAuthPage"));
const LeanCanvasPage = lazy(() => import("./pages/LeanCanvasPage"));
const ScalingLeanPage = lazy(() => import("./pages/ScalingLeanPage"));
const BusinessModelPage = lazy(() => import("./pages/BusinessModelPage"));
const GreenBusinessPage = lazy(() => import("./pages/GreenBusinessPage"));
const GrowthMetricsPage = lazy(() => import("./pages/GrowthMetricsPage"));
const EcosystemPage = lazy(() => import("./pages/EcosystemPage"));
const StartupsPage = lazy(() => import("./pages/StartupsPage"));
const CChiefPage = lazy(() => import("./pages/CChiefPage"));
const AcademyCoursePage = lazy(() => import("./pages/AcademyCoursePage"));
const FormationsPage = lazy(() => import("./pages/FormationsPage"));
const CroissancePage = lazy(() => import("./pages/CroissancePage"));
const EffectuationPage = lazy(() => import("./pages/EffectuationPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const ForumPage = lazy(() => import("./pages/ForumPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const IncubationDashboard = lazy(() => import("./pages/IncubationDashboard"));
const NewIncubationProject = lazy(() => import("./pages/NewIncubationProject"));
const IncubationProject = lazy(() => import("./pages/IncubationProject"));
const TestDetail = lazy(() => import("./pages/TestDetail"));
const KnowledgeBase = lazy(() => import("./pages/KnowledgeBase"));
const ResetPasswordPage = lazy(() => import("./pages/ResetPasswordPage"));
const LeanCanvasLabPage = lazy(() => import("./pages/LeanCanvasLabPage"));
const MarketIntelligencePage = lazy(() => import("./pages/MarketIntelligencePage"));
const StrategicConsolePage = lazy(() => import("./pages/StrategicConsolePage"));
const InvestPage = lazy(() => import("./pages/InvestPage"));
const MarketplacePage = lazy(() => import("./pages/MarketplacePage"));
const StartupDetailPage = lazy(() => import("./pages/StartupDetailPage"));
const StartupPrivateSpace = lazy(() => import("./pages/StartupPrivateSpace"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const MyConsentPage = lazy(() => import("./pages/MyConsentPage"));
const DataRightsCenter = lazy(() => import("./pages/DataRightsCenter"));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const MissionControl = lazy(() => import("./pages/MissionControl"));
const UserRolesPage = lazy(() => import("./pages/UserRolesPage"));
const RoadmapPage = lazy(() => import("./pages/RoadmapPage"));
const DealRoomPage = lazy(() => import("./pages/DealRoomPage"));
const MentorsPage = lazy(() => import("./pages/MentorsPage"));
const MentorProfilePage = lazy(() => import("./pages/MentorProfilePage"));
const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const FundingPage = lazy(() => import("./pages/FundingPage"));
const FundingApplicationsPage = lazy(() => import("./pages/FundingApplicationsPage"));
const CommunityFeedPage = lazy(() => import("./pages/CommunityFeedPage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const CofounderMatchingPage = lazy(() => import("./pages/CofounderMatchingPage"));
const LegalCompliancePage = lazy(() => import("./pages/LegalCompliancePage"));
const PartnersDirectoryPage = lazy(() => import("./pages/PartnersDirectoryPage"));
const DevenirFormateurPage = lazy(() => import("./pages/DevenirFormateurPage"));
const FounderWorkspace = lazy(() => import("./pages/FounderWorkspace"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LanguageSync />
        <CookieConsentBanner />
        <Suspense fallback={<RouteSkeleton />}>
        <Routes>

          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/auth" element={<AdminAuthPage />} />
          <Route path="/formations" element={<FormationsPage />} />
          {/* Every course needs an access code (src/lib/courseAccess.ts). */}
          <Route element={<CourseCodeGate />}>
            <Route path="/formation/design-thinking" element={<AcademyCoursePage slug="design-thinking" />} />
            <Route path="/formation/lean-canvas" element={<LeanCanvasPage />} />
            <Route path="/formation/scaling-lean" element={<ScalingLeanPage />} />
            <Route path="/formation/growth-hacking" element={<AcademyCoursePage slug="growth-hacking" />} />
            <Route path="/formation/business-model" element={<BusinessModelPage />} />
            <Route path="/formation/green-business" element={<GreenBusinessPage />} />
            <Route path="/formation/metriques-croissance" element={<GrowthMetricsPage />} />
            <Route path="/formation/bm-comparison" element={<AcademyCoursePage slug="bm-comparison" />} />
            <Route path="/formation/croissance" element={<CroissancePage />} />
            <Route path="/formation/startup-marketing" element={<AcademyCoursePage slug="startup-marketing" />} />
            <Route path="/formation/operating-model" element={<AcademyCoursePage slug="operating-model" />} />
            <Route path="/formation/mental-models" element={<AcademyCoursePage slug="mental-models" />} />
            <Route path="/formation/platform-strategy" element={<AcademyCoursePage slug="platform-strategy" />} />
            <Route path="/formation/startup-montage" element={<AcademyCoursePage slug="startup-montage" />} />
            <Route path="/formation/disciplined-entrepreneurship" element={<AcademyCoursePage slug="disciplined-entrepreneurship" />} />
            <Route path="/startups" element={<StartupsPage />} />
            <Route path="/formation/effectuation" element={<EffectuationPage />} />
            <Route path="/formation/c-chief" element={<AcademyCoursePage slug="c-chief" />} />
            <Route path="/formation/economie-circulaire" element={<AcademyCoursePage slug="economie-circulaire" />} />
            <Route path="/formation/ai-business" element={<AcademyCoursePage slug="ai-business" />} />
          </Route>
          <Route path="/ecosysteme" element={<EcosystemPage />} />
          <Route path="/fondements/effectuation" element={<Navigate to="/formation/effectuation" replace />} />
          <Route path="/c-chief" element={<CChiefPage />} />
          <Route path="/recherche" element={<SearchPage />} />
          <Route path="/pole-strategique" element={<StrategicAccessGate><IncubationDashboard /></StrategicAccessGate>} />
          <Route path="/pole-strategique/new" element={<StrategicAccessGate><NewIncubationProject /></StrategicAccessGate>} />
          <Route path="/pole-strategique/:id" element={<StrategicAccessGate><IncubationProject /></StrategicAccessGate>} />
          <Route path="/pole-strategique/:projectId/test/:testId" element={<StrategicAccessGate><TestDetail /></StrategicAccessGate>} />
          <Route path="/strategic-console/:projectId" element={<StrategicAccessGate><StrategicConsolePage /></StrategicAccessGate>} />
          <Route path="/dashboard" element={<FounderWorkspace />} />
          <Route path="/incubation-dashboard" element={<Navigate to="/dashboard" replace />} />
          <Route path="/mvp-validator" element={<Navigate to="/dashboard" replace />} />
          <Route path="/project-context-hub" element={<Navigate to="/dashboard" replace />} />
          <Route path="/communaute" element={<CommunityPage />} />
          <Route path="/communaute/invest" element={<InvestPage />} />
          <Route path="/communaute/forum" element={<ForumPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/marketplace/:slug" element={<StartupDetailPage />} />
          <Route path="/startup-space/:id" element={<StartupPrivateSpace />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/communaute/lean-canvas-lab" element={<LeanCanvasLabPage />} />
          <Route path="/lean-canvas-lab" element={<Navigate to="/communaute/lean-canvas-lab" replace />} />
          <Route path="/market-intelligence" element={<MarketIntelligencePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/legal/:slug" element={<LegalPage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/profil/consentement" element={<MyConsentPage />} />
          <Route path="/profil/donnees" element={<DataRightsCenter />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/mission-control" element={<MissionControl />} />
          <Route path="/contexte-projet" element={<Navigate to="/dashboard" replace />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/deal-room" element={<DealRoomPage />} />
          <Route path="/mentors" element={<MentorsPage />} />
          <Route path="/mentors/:id" element={<MentorProfilePage />} />
          <Route path="/mentor-dashboard" element={<Navigate to="/mission-control?role=mentor&tab=sessions" replace />} />
          <Route path="/coach-dashboard" element={<Navigate to="/mission-control?role=mentor&tab=sessions" replace />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/financement" element={<FundingPage />} />
          <Route path="/candidatures" element={<FundingApplicationsPage />} />
          <Route path="/feed" element={<CommunityFeedPage />} />
          <Route path="/evenements" element={<EventsPage />} />
          <Route path="/cofounders" element={<CofounderMatchingPage />} />
          <Route path="/profil/conformite" element={<LegalCompliancePage />} />
          <Route path="/profil/roles" element={<UserRolesPage />} />
          <Route path="/annuaire" element={<PartnersDirectoryPage />} />
          <Route path="/partenaires" element={<PartnersDirectoryPage />} />
          <Route path="/communaute/devenir-formateur" element={<DevenirFormateurPage />} />
          <Route path="*" element={<NotFound />} />

        </Routes>
        </Suspense>
        <BottomNav />
        <UnifiedAICopilot />
        <OfflineIndicator />
        <InstallPwaPrompt />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

