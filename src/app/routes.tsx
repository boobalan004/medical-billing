import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { PatientsPage } from "./pages/PatientsPage";
import { BillingPage } from "./pages/BillingPage";
import { AppointmentsPage } from "./pages/AppointmentsPage";
import { ClinicalPage } from "./pages/ClinicalPage";
import { DepartmentsPage } from "./pages/DepartmentsPage";
import { AccountingPage } from "./pages/AccountingPage";
import { SettingsPage } from "./pages/SettingsPage";
import { PreviewInvoicePage } from "./pages/PreviewInvoicePage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "patients", Component: PatientsPage },
      { path: "billing", Component: BillingPage },
      { path: "appointments", Component: AppointmentsPage },
      { path: "clinical", Component: ClinicalPage },
      { path: "departments", Component: DepartmentsPage },
      { path: "accounting", Component: AccountingPage },
      { path: "settings", Component: SettingsPage },
      { path: "invoice/preview", Component: PreviewInvoicePage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
