import { ColorModeContext, useMode } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";

import Dashboard from "./scenes/dashboard";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import RelatorioInspecao from "./scenes/RI/index";
import RelatorioNaoConformidade from "./scenes/RNC/index";
import RelatorioReparo from "./scenes/RR/index";
import CR from "./scenes/CR/index";
import CF from "./scenes/CF/index";
import Contacts from "./scenes/contacts";
import Invoices from "./scenes/invoices";
import Form from "./scenes/CF";
import Digestor from "./scenes/Digestor";
import FornoCal from "./scenes/FornoCal";
import FAQ from "./scenes/faq";

import JanelaPrestador from "./scenes/JanelaPrestador";

function App() {
  const [theme, colorMode] = useMode();

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <div
          className="app"
          style={{
            display: "flex",
            alignItems: "stretch",
            width: "100%",
            minHeight: "100vh",
          }}
        >
          <Sidebar />

          <main
            className="content"
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Topbar />

            <div
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />

                <Route
                  path="/JanelaPrestador"
                  element={<JanelaPrestador />}
                />

                <Route
                  path="/RI"
                  element={<RelatorioInspecao />}
                />

                <Route
                  path="/RNC"
                  element={<RelatorioNaoConformidade />}
                />

                <Route
                  path="/RR"
                  element={<RelatorioReparo />}
                />

                <Route path="/cr" element={<CR />} />


                <Route path="/cf" element={<CF />} />


                <Route
                  path="/digestor"
                  element={<Digestor />}
                />

                <Route
                  path="/fornocal"
                  element={<FornoCal />}
                />

                <Route
                  path="/invoices"
                  element={<Invoices />}
                />

                <Route path="/form" element={<Form />} />

                <Route
                  path="/digestor"
                  element={<Digestor />}
                />

                <Route path="/faq" element={<FAQ />} />
              </Routes>
            </div>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;