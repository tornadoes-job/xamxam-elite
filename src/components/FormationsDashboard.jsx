import { useState } from "react";
import { GlobalStyles } from "./ui/GlobalStyles";
import { LoadingScreen } from "./ui/LoadingScreen";
import { Sidebar } from "./layout/Sidebar";
import { Topbar } from "./layout/Topbar";
import { DashboardView } from "./views/DashboardView";
import { TableView } from "./views/TableView";
import { useTheme } from "../hooks/useTheme";
import { useSheetData } from "../hooks/useSheetData";
import { useFilteredData } from "../hooks/useFilteredData";

/**
 * Composant principal FormationsDashboard
 * Orchestre l'ensemble des composants et hooks
 */
export default function FormationsDashboard() {
  // États locaux
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Hooks personnalisés
  const { theme, darkMode, toggleTheme } = useTheme(true);
  const { rows, loading, error } = useSheetData(false);
  const {
    enriched,
    allFormations,
    filtered,
    formationData,
    modeData,
    niveauData,
    filiereData,
    stats,
  } = useFilteredData(rows, "", "Tous", "Tous");

  // Affichage de l'écran de chargement
  if (loading) {
    return (
      <>
        <GlobalStyles theme={theme} />
        <LoadingScreen theme={theme} />
      </>
    );
  }

  return (
    <>
      <GlobalStyles theme={theme} />
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background: theme.bg,
        }}
      >
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 95,
              display: "none",
            }}
            className="mobile-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          theme={theme}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSidebarOpen(false);
          }}
          useDemo={false}
          onDataSourceChange={() => {}}
          filteredCount={filtered.length}
          totalCount={rows.length}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Main Content */}
        <div
          className="main-content"
          style={{
            marginLeft: 260,
            flex: 1,
            minHeight: "100vh",
            background: theme.bg,
            transition: "margin-left 0.3s ease",
          }}
        >
          {/* Topbar */}
          <Topbar 
            theme={theme} 
            activeTab={activeTab} 
            useDemo={false}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
          />

          {/* Error Message */}
          {error && (
            <div
              style={{
                margin: "20px 32px",
                padding: "16px 20px",
                background: `${theme.danger}18`,
                border: `1px solid ${theme.danger}`,
                borderRadius: 12,
                color: theme.danger,
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {/* Content */}
          <div className="content-padding" style={{ padding: "32px 40px" }}>
            {activeTab === "dashboard" && (
              <DashboardView
                theme={theme}
                filtered={filtered}
                formationData={formationData}
                modeData={modeData}
                niveauData={niveauData}
                filiereData={filiereData}
                stats={stats}
                allFormations={allFormations}
              />
            )}

            {activeTab === "table" && (
              <TableView
                data={enriched}
                allFormations={allFormations}
                theme={theme}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }
          .sidebar.open {
            transform: translateX(0);
            box-shadow: 4px 0 24px rgba(0,0,0,0.2);
          }
          .main-content {
            margin-left: 0 !important;
          }
          .mobile-overlay {
            display: block !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
