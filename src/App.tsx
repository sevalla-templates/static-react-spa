
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import WeeklyReport from "./pages/WeeklyReport";
import ReportHistory from "./pages/ReportHistory";
import NotFound from "./pages/NotFound";
import AuthLayout from "./pages/auth/AuthLayout";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import AdvanceList from "./pages/advance/AdvanceList";
import Profile from "./pages/Profile";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/task/AddTaskForm";
import AdminPanel from "./components/AdminPanel";
import AddAdvance from "./pages/advance/AddAdvance";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import { useValidationStatus } from "@/hooks/useValidationStatus";
import { useAuth } from "@/hooks/useAuth";
import ValidationRequired from "@/components/auth/ValidationRequired";
import UserManagement from "./pages/UserManagement";
import UserDetails from "./pages/UserDetails";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

// Garde de validation: Un HOC pour protéger les routes
const ValidationGuard = ({
  children
}) => {
  const {
    user
  } = useAuth();
  const {
    isValidated
  } = useValidationStatus();

  // Si l'utilisateur n'est pas connecté ou si nous chargeons encore le statut de validation
  if (!user || isValidated === null) {
    return children;
  }

  // Si l'utilisateur n'est pas validé
  if (isValidated === false) {
    return <ValidationRequired />;
  }

  // Si l'utilisateur est validé
  return children;
};

const AppContent = () => {
  const location = useLocation();
  const hiddenRoutes = ['/', '/auth/login', '/auth/signup'];
  const shouldHideSidebarTrigger = hiddenRoutes.includes(location.pathname);
  
  return (
    <div className="flex min-h-screen w-full deep-blue-gradient">
      <AppSidebar />
      <div className="flex-1 flex flex-col bg-gray-100">
        {!shouldHideSidebarTrigger && (
          <div className="border-b border-blue-900 px-4 py-2 bg-zinc-900">
            <SidebarTrigger className="inline-flex text-white" />
          </div>
        )}
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/tasks" element={
            <ValidationGuard>
              <TaskList />
            </ValidationGuard>
          } />
          <Route path="/tasks/add" element={
            <ValidationGuard>
              <AddTaskForm />
            </ValidationGuard>
          } />
          <Route path="/admin" element={
            <ValidationGuard>
              <AdminPanel />
            </ValidationGuard>
          } />
          <Route path="/users" element={
            <ValidationGuard>
              <UserManagement />
            </ValidationGuard>
          } />
          <Route path="/admin/dashboard" element={
            <ValidationGuard>
              <AdminDashboard />
            </ValidationGuard>
          } />
          <Route path="/weekly-report" element={
            <ValidationGuard>
              <WeeklyReport />
            </ValidationGuard>
          } />
          <Route path="/report-history" element={
            <ValidationGuard>
              <ReportHistory />
            </ValidationGuard>
          } />
          <Route path="/advance/list" element={
            <ValidationGuard>
              <AdvanceList />
            </ValidationGuard>
          } />
          <Route path="/advance/add" element={
            <ValidationGuard>
              <AddAdvance />
            </ValidationGuard>
          } />
          <Route path="/profile" element={
            <ValidationGuard>
              <Profile />
            </ValidationGuard>
          } />
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />
          </Route>
          <Route path="/user-details/:id" element={
            <ValidationGuard>
              <UserDetails />
            </ValidationGuard>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider>
          <AppContent />
          <Toaster />
          <Sonner />
        </SidebarProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
