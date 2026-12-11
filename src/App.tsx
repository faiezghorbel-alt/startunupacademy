import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import WelcomeVideoModal from "./components/WelcomeVideoModal";
import ProtectedFormation from "./components/ProtectedFormation";
import StrategicAccessGate from "./components/strategic/StrategicAccessGate";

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
const DesignThinkingPage = lazy(() => import("./pages/DesignThinkingPage"));
const LeanCanvasPage = lazy(() => import("./pages/LeanCanvasPage"));
const GrowthHackingPage = lazy(() => import("./pages/GrowthHackingPage"));
const BusinessModelPage = lazy(() => import("./pages/BusinessModelPage"));
const StartupMarketingPage = lazy(() => import("./pages/StartupMarketingPage"));
const EcosystemPage = lazy(() => import("./pages/EcosystemPage"));
const StartupsPage = lazy(() => import("./pages/StartupsPage"));
const OperatingModelPage = lazy(() => import("./pages/OperatingModelPage"));
const CChiefPage = lazy(() => import("./pages/CChiefPage"));
const FormationsPage = lazy(() => import("./pages/FormationsPage"));
const BMComparisonPage = lazy(() => import("./pages/BMComparisonPage"));
const CroissancePage = lazy(() => import("./pages/CroissancePage"));
const MentalModelsPage = lazy(() => import("./pages/MentalModelsPage"));
const EffectuationPage = lazy(() => import("./pages/EffectuationPage"));
const PlatformStrategyPage = lazy(() => import("./pages/PlatformStrategyPage"));
const StartupMontagePage = lazy(() => import("./pages/StartupMontagePage"));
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
const DisciplinedEntrepreneurshipPage = lazy(() => import("./pages/DisciplinedEntrepreneurshipPage"));
const LeanCanvasLabPage = lazy(() => import("./pages/LeanCanvasLabPage"));
const MarketIntelligencePage = lazy(() => import("./pages/MarketIntelligencePage"));
const StrategicConsolePage = lazy(() => import("./pages/StrategicConsolePage"));
const InvestPage = lazy(() => import("./pages/InvestPage"));
const AIBusinessPage = lazy(() => import("./pages/AIBusinessPage"));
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
        <WelcomeVideoModal />
        <CookieConsentBanner />
        <Suspense fallback={<RouteSkeleton />}>
        <Routes>

          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/auth" element={<AdminAuthPage />} />
          <Route path="/formations" element={<FormationsPage />} />
          <Route path="/formation/design-thinking" element={<ProtectedFormation contentSlug="design-thinking" contentName="Design Thinking"><DesignThinkingPage /></ProtectedFormation>} />
          <Route path="/formation/lean-canvas" element={<ProtectedFormation contentSlug="lean-canvas" contentName="Lean Canvas"><LeanCanvasPage /></ProtectedFormation>} />
          <Route path="/formation/growth-hacking" element={<ProtectedFormation contentSlug="growth-hacking" contentName="Growth Hacking"><GrowthHackingPage /></ProtectedFormation>} />
          <Route path="/formation/business-model" element={<ProtectedFormation contentSlug="business-model" contentName="Business Model"><BusinessModelPage /></ProtectedFormation>} />
          <Route path="/formation/bm-comparison" element={<ProtectedFormation contentSlug="bm-comparison" contentName="BMC vs Lean Canvas"><BMComparisonPage /></ProtectedFormation>} />
          <Route path="/formation/croissance" element={<ProtectedFormation contentSlug="croissance" contentName="Croissance & Métriques"><CroissancePage /></ProtectedFormation>} />
          <Route path="/formation/startup-marketing" element={<ProtectedFormation contentSlug="startup-marketing" contentName="Marketing Startups"><StartupMarketingPage /></ProtectedFormation>} />
          <Route path="/formation/operating-model" element={<ProtectedFormation contentSlug="operating-model" contentName="Operating Model"><OperatingModelPage /></ProtectedFormation>} />
          <Route path="/formation/mental-models" element={<ProtectedFormation contentSlug="mental-models" contentName="Mental Models"><MentalModelsPage /></ProtectedFormation>} />
          <Route path="/formation/platform-strategy" element={<ProtectedFormation contentSlug="platform-strategy" contentName="Platform Strategy"><PlatformStrategyPage /></ProtectedFormation>} />
          <Route path="/formation/startup-montage" element={<ProtectedFormation contentSlug="startup-montage" contentName="Montage des Startups"><StartupMontagePage /></ProtectedFormation>} />
          <Route path="/formation/disciplined-entrepreneurship" element={<ProtectedFormation contentSlug="disciplined-entrepreneurship" contentName="Disciplined Entrepreneurship"><DisciplinedEntrepreneurshipPage /></ProtectedFormation>} />
          <Route path="/ecosysteme" element={<ProtectedFormation contentSlug="ecosysteme" contentName="Écosystème Startup Tunisien"><EcosystemPage /></ProtectedFormation>} />
          <Route path="/startups" element={<StartupsPage />} />
          <Route path="/formation/effectuation" element={<ProtectedFormation contentSlug="effectuation" contentName="Effectuation"><EffectuationPage /></ProtectedFormation>} />
          <Route path="/fondements/effectuation" element={<Navigate to="/formation/effectuation" replace />} />
          <Route path="/c-chief" element={<ProtectedFormation contentSlug="c-chief" contentName="C-CHIEF Leadership"><CChiefPage /></ProtectedFormation>} />
          <Route path="/formation/ai-business" element={<ProtectedFormation contentSlug="ai-business" contentName="AI Business"><AIBusinessPage /></ProtectedFormation>} />
          <Route path="/recherche" element={<SearchPage />} />
          <Route path="/pole-strategique" element={<StrategicAccessGate><IncubationDashboard /></StrategicAccessGate>} />
          <Route path="/pole-strategique/new" element={<StrategicAccessGate><NewIncubationProject /></StrategicAccessGate>} />
          <Route path="/pole-strategique/:id" element={<StrategicAccessGate><IncubationProject /></StrategicAccessGate>} />
          <Route path="/pole-strategique/:projectId/test/:testId" element={<StrategicAccessGate><TestDetail /></StrategicAccessGate>} />
          <Route path="/strategic-console/:projectId" element={<StrategicAccessGate><StrategicConsolePage /></StrategicAccessGate>} />
          <Route path="/dashboard" element={<FounderWorkspace />} />
          <Route path="/incubation-dashboard" element={<FounderWorkspace />} />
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

