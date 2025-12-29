import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import UserDashboard from '../pages/UserDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import AppLayout from '../layouts/AppLayout';
import {
  GeneralAssistantPage,
  PlanFeasibilityPage,
  PlanBidPage,
  ScheduleNetworkPage,
  DocFormatPage,
  ReportGenPage,
  DwgSearchPage,
  ProjectSummaryPage,
  BiddocToolPage,
  DocDiffPage,
  // KeyanToolPage
} from '../pages/tools';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />
      },
      {
        path: 'login',
        element: <LoginPage />
      },
      {
        path: 'user',
        element: <UserDashboard />
      },
      {
        path: 'admin',
        element: <AdminDashboard />
      },
      // 工具路由
      {
        path: 'tool/general_assistant',
        element: <GeneralAssistantPage />
      },
      {
        path: 'tool/plan_feasibility',
        element: <PlanFeasibilityPage />
      },
      {
        path: 'tool/plan_bid',
        element: <PlanBidPage />
      },
      {
        path: 'tool/schedule_network',
        element: <ScheduleNetworkPage />
      },
      {
        path: 'tool/doc_format',
        element: <DocFormatPage />
      },
      {
        path: 'tool/report_gen',
        element: <ReportGenPage />
      },
      {
        path: 'tool/dwg_search',
        element: <DwgSearchPage />
      },
      {
        path: 'tool/project_summary',
        element: <ProjectSummaryPage />
      },
      {
        path: 'tool/biddoc-tool',
        element: <BiddocToolPage />
      },
      {
        path: 'tool/doc_diff',
        element: <DocDiffPage />
      },
      // {
      //   path: 'tool/keyan-tool',
      //   element: <KeyanToolPage />
      // }
    ]
  }
]);

export default router;