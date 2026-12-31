
import { createBrowserRouter, Navigate } from "react-router-dom";

import HomePage from "@/pages/public/HomePage";

import AuthLayout from "@/layouts/AuthLayout";
import StudentLayout from "@/layouts/StudentLayout";
import LecturerLayout from "@/layouts/LecturerLayout";
import AdminLayout from "@/layouts/AdminLayout";

import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";

import ProtectedRoute from "@/components/shared/ProtectedRoute";
import PortalDashboardPage from "@/pages/shared/PortalDashboardPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },

  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
      { path: "/reset-password", element: <ResetPasswordPage /> },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["student"]} />,
    children: [
      {
        path: "/student",
        element: <StudentLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/student/dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <PortalDashboardPage role="student" />,
          },
          {
            path: "courses",
            element: <PortalDashboardPage role="student" />,
          },
          {
            path: "timetable",
            element: <PortalDashboardPage role="student" />,
          },
          {
            path: "attendance",
            element: <PortalDashboardPage role="student" />,
          },
          {
            path: "finance",
            element: <PortalDashboardPage role="student" />,
          },
          {
            path: "messages",
            element: <PortalDashboardPage role="student" />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["lecturer"]} />,
    children: [
      {
        path: "/lecturer",
        element: <LecturerLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/lecturer/dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <PortalDashboardPage role="lecturer" />,
          },
          {
            path: "courses",
            element: <PortalDashboardPage role="lecturer" />,
          },
          {
            path: "attendance",
            element: <PortalDashboardPage role="lecturer" />,
          },
          {
            path: "students",
            element: <PortalDashboardPage role="lecturer" />,
          },
          {
            path: "messages",
            element: <PortalDashboardPage role="lecturer" />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/admin/dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "students",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "programs",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "courses",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "timetables",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "finance",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "reports",
            element: <PortalDashboardPage role="admin" />,
          },
          {
            path: "settings",
            element: <PortalDashboardPage role="admin" />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

import {
  StudentTransportDashboardPage,
  TransportRoutesPage,
  TransportRouteDetailsPage,
  TransportPassPage,
  TransportSchedulePage,
  TransportAnnouncementsPage,
  DriverDashboardPage,
  DriverTripsPage,
  DriverIncidentReportPage,
  AdminTransportDashboardPage,
  RouteManagementPage,
  FleetManagementPage,
  DriverManagementPage,
  TripSchedulingPage,
  TransportPassManagementPage,
  TransportReportsPage,
} from "@/features/transport";
import {
  MaintenanceSchedulePage,
  TechnicianDirectoryPage,
  MaintenanceTeamsPage,
  MaintenanceTeamDetailsPage,
  ElectricalMaintenancePage,
  PlumbingMaintenancePage,
  CleaningManagementPage,
  EquipmentRegisterPage,
  EquipmentDetailsPage,
  MaintenanceInventoryPage,
  ContractorManagementPage,
  MaintenanceExpensesPage,
  FacilityUtilisationPage,
  FacilityReportsPage,
  FacilityFaultReportPage,
} from "@/features/facilities";
