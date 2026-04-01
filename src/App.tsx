import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { I18nProvider } from "@/i18n/useTranslation";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  LayoutDashboard, CreditCard, Calendar, BookOpen, Receipt, User,
  BarChart3, Users, Dumbbell, MapPin, Package, Wallet, Bell, Settings,
  ScanLine, Clock, Search, History,
} from "lucide-react";

// Public
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Memberships from "@/pages/Memberships";
import Checkout from "@/pages/Checkout";
import NotFound from "@/pages/NotFound";

// Client
import ClientDashboard from "@/pages/client/Dashboard";
import ClientMembership from "@/pages/client/Membership";
import ClassCalendar from "@/pages/client/ClassCalendar";
import ClientBookings from "@/pages/client/Bookings";
import ClientInvoices from "@/pages/client/Invoices";
import ClientProfile from "@/pages/client/Profile";
import ClientQR from "@/pages/client/QRCode";

// Admin
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminAnalytics from "@/pages/admin/Analytics";
import AdminMembers from "@/pages/admin/Members";
import AdminTrainers from "@/pages/admin/Trainers";
import AdminLocations from "@/pages/admin/Locations";
import AdminPlans from "@/pages/admin/Plans";
import AdminPayments from "@/pages/admin/Payments";
import AdminNotifications from "@/pages/admin/Notifications";
import AdminSettings from "@/pages/admin/Settings";

// Reception
import ReceptionScanner from "@/pages/reception/Scanner";
import ReceptionSchedule from "@/pages/reception/Schedule";
import ReceptionLookup from "@/pages/reception/Lookup";
import ReceptionHistory from "@/pages/reception/History";

// Trainer
import TrainerSchedule from "@/pages/trainer/Schedule";
import TrainerClients from "@/pages/trainer/Clients";
import TrainerProfile from "@/pages/trainer/Profile";

const queryClient = new QueryClient();

const clientNav = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Panou" },
  { to: "/dashboard/membership", icon: CreditCard, label: "Abonament" },
  { to: "/dashboard/classes", icon: Calendar, label: "Clase" },
  { to: "/dashboard/bookings", icon: BookOpen, label: "Rezervări" },
  { to: "/dashboard/invoices", icon: Receipt, label: "Facturi" },
  { to: "/dashboard/profile", icon: User, label: "Profil" },
];

const adminNav = [
  { to: "/admin", icon: LayoutDashboard, label: "Panou" },
  { to: "/admin/analytics", icon: BarChart3, label: "Analiză" },
  { to: "/admin/members", icon: Users, label: "Membri" },
  { to: "/admin/trainers", icon: Dumbbell, label: "Antrenori" },
  { to: "/admin/locations", icon: MapPin, label: "Locații" },
  { to: "/admin/plans", icon: Package, label: "Abonamente" },
  { to: "/admin/payments", icon: Wallet, label: "Plăți" },
  { to: "/admin/notifications", icon: Bell, label: "Notificări" },
  { to: "/admin/settings", icon: Settings, label: "Setări" },
];

const managerNav = [
  { to: "/manager", icon: LayoutDashboard, label: "Panou" },
  { to: "/manager/analytics", icon: BarChart3, label: "Analiză" },
  { to: "/manager/members", icon: Users, label: "Membri" },
  { to: "/manager/trainers", icon: Dumbbell, label: "Antrenori" },
  { to: "/manager/checkins", icon: ScanLine, label: "Check-in" },
];

const receptionNav = [
  { to: "/reception", icon: ScanLine, label: "Scanner" },
  { to: "/reception/schedule", icon: Clock, label: "Program" },
  { to: "/reception/lookup", icon: Search, label: "Căutare" },
  { to: "/reception/history", icon: History, label: "Istoric" },
];

const trainerNav = [
  { to: "/trainer", icon: Calendar, label: "Program" },
  { to: "/trainer/clients", icon: Users, label: "Clienți" },
  { to: "/trainer/profile", icon: User, label: "Profil" },
];

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/memberships" element={<Memberships />} />
              <Route path="/checkout" element={<Checkout />} />

              {/* Client */}
              <Route element={<AppLayout navItems={clientNav} />}>
                <Route path="/dashboard" element={<ClientDashboard />} />
                <Route path="/dashboard/membership" element={<ClientMembership />} />
                <Route path="/dashboard/classes" element={<ClassCalendar />} />
                <Route path="/dashboard/bookings" element={<ClientBookings />} />
                <Route path="/dashboard/invoices" element={<ClientInvoices />} />
                <Route path="/dashboard/profile" element={<ClientProfile />} />
                <Route path="/dashboard/qr" element={<ClientQR />} />
              </Route>

              {/* Admin */}
              <Route element={<AppLayout navItems={adminNav} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/analytics" element={<AdminAnalytics />} />
                <Route path="/admin/members" element={<AdminMembers />} />
                <Route path="/admin/trainers" element={<AdminTrainers />} />
                <Route path="/admin/locations" element={<AdminLocations />} />
                <Route path="/admin/plans" element={<AdminPlans />} />
                <Route path="/admin/payments" element={<AdminPayments />} />
                <Route path="/admin/notifications" element={<AdminNotifications />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Route>

              {/* Manager (reuses admin screens scoped) */}
              <Route element={<AppLayout navItems={managerNav} />}>
                <Route path="/manager" element={<AdminDashboard />} />
                <Route path="/manager/analytics" element={<AdminAnalytics />} />
                <Route path="/manager/members" element={<AdminMembers />} />
                <Route path="/manager/trainers" element={<AdminTrainers />} />
                <Route path="/manager/checkins" element={<ReceptionHistory />} />
              </Route>

              {/* Reception */}
              <Route element={<AppLayout navItems={receptionNav} />}>
                <Route path="/reception" element={<ReceptionScanner />} />
                <Route path="/reception/schedule" element={<ReceptionSchedule />} />
                <Route path="/reception/lookup" element={<ReceptionLookup />} />
                <Route path="/reception/history" element={<ReceptionHistory />} />
              </Route>

              {/* Trainer */}
              <Route element={<AppLayout navItems={trainerNav} />}>
                <Route path="/trainer" element={<TrainerSchedule />} />
                <Route path="/trainer/clients" element={<TrainerClients />} />
                <Route path="/trainer/profile" element={<TrainerProfile />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
