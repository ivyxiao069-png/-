"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { PageId } from "./data/mock/navigation";
import { AppLayout } from "./layouts/AppLayout";
import { TodayOperationsPage } from "./features/today/TodayOperationsPage";
import {
  AssetsPage,
  OperationsPage,
  ProductsPage,
  ProductionPage,
  SettingsPage,
} from "./features/workbench/WorkbenchPages";

function App() {
  const [activePage, setActivePage] = useState<PageId>("today");

  const pages: Record<PageId, ReactNode> = {
    today: <TodayOperationsPage />,
    assets: <AssetsPage />,
    production: <ProductionPage />,
    products: <ProductsPage />,
    operations: <OperationsPage />,
    settings: <SettingsPage />,
  };

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      {pages[activePage]}
    </AppLayout>
  );
}

export default App;
