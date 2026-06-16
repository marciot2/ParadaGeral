import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import "react-pro-sidebar/dist/css/styles.css";

import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import { tokens } from "../../theme";

import CRIcon from "../../components/CRIcons";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import Battery6BarIcon from "@mui/icons-material/Battery6Bar";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const Item = ({ title, to, icon, selected, setSelected, isCollapsed }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <MenuItem
      active={selected === title}
      style={{
        color: colors.grey[100],
      }}
      onClick={() => setSelected(title)}
      icon={icon}
    >
      {!isCollapsed && (
        <Typography
          sx={{
            whiteSpace: "normal",
            wordBreak: "break-word",
            lineHeight: "1.2",
            fontSize: "14px",
          }}
        >
          {title}
        </Typography>
      )}

      <Link to={to} />
    </MenuItem>
  );
};

const SectionTitle = ({
  title,
  sectionKey,
  openSection,
  toggleSection,
  isCollapsed,
  colors,
}) => {
  if (isCollapsed) {
    return null;
  }

  const isOpen = openSection === sectionKey;

  return (
    <Box
      onClick={() => toggleSection(sectionKey)}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        m: "15px 15px 5px 20px",
        cursor: "pointer",
        userSelect: "none",
        color: colors.grey[300],
        "&:hover": {
          color: "#868dfb",
        },
      }}
    >
      <Typography variant="h6">{title}</Typography>

      {isOpen ? (
        <KeyboardArrowDownIcon sx={{ fontSize: "20px" }} />
      ) : (
        <KeyboardArrowRightIcon sx={{ fontSize: "20px" }} />
      )}
    </Box>
  );
};

const Sidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  const [openSection, setOpenSection] = useState("caldeiraRecuperacao");

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? "" : section));
  };

  return (
    <Box
      sx={{
        height: "100vh",

        "& .pro-sidebar": {
          height: "100vh !important",
          transition: "all 0.3s ease !important",
        },

        "& .pro-sidebar-inner": {
          background: `${colors.primary[400]} !important`,
        },

        "& .pro-sidebar-layout": {
          overflowY: "auto !important",
          overflowX: "hidden !important",
        },

        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },

        "& .pro-inner-item": {
          padding: "8px 20px 8px 20px !important",
          minHeight: "45px",
          display: "flex",
          alignItems: "center",
        },

        "& .pro-inner-item:hover": {
          color: "#868dfb !important",
        },

        "& .pro-menu-item.active": {
          color: "#6870fa !important",
        },

        "& .pro-item-content": {
          whiteSpace: "normal !important",
          overflow: "visible !important",
          textOverflow: "unset !important",
        },

        "& .pro-menu-item": {
          height: "auto !important",
        },

        "& .pro-sidebar.collapsed": {
          width: "80px !important",
          minWidth: "80px !important",
        },

        "& .pro-sidebar.collapsed .pro-inner-item": {
          padding: "12px 0 !important",
          justifyContent: "center !important",
        },

        "& .pro-sidebar.collapsed .pro-icon-wrapper": {
          marginRight: "0 !important",
        },

        "& .pro-sidebar.collapsed .pro-item-content": {
          display: "none !important",
        },
      }}
    >
      <ProSidebar collapsed={isCollapsed} width="300px" collapsedWidth="80px">
        <Menu iconShape="square">
          <MenuItem
            onClick={toggleSidebar}
            icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
            style={{
              margin: "10px 0 20px 0",
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px"
              >
                <Typography variant="h3" color={colors.grey[100]}>
                  ADMINIS
                </Typography>

                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSidebar();
                  }}
                >
                  <MenuOutlinedIcon />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {!isCollapsed && (
            <Box mb="25px">
              <Box display="flex" justifyContent="center" alignItems="center">
                <img
                  alt="profile-user"
                  width="100px"
                  height="100px"
                  src="../../assets/user1.png"
                  style={{
                    cursor: "pointer",
                    borderRadius: "50%",
                  }}
                />
              </Box>

              <Box textAlign="center">
                <Typography
                  variant="h2"
                  color={colors.grey[100]}
                  fontWeight="bold"
                  sx={{ m: "10px 0 0 0" }}
                >
                  Márcio Oliveira
                </Typography>

                <Typography variant="h5" color={colors.greenAccent[500]}>
                  Administrador
                </Typography>
              </Box>
            </Box>
          )}

          <Box paddingLeft={isCollapsed ? "0px" : "5%"}>
            <Item
              title="Dashboard"
              to="/"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed}
            />



            <SectionTitle
              title="CADASTRO:"
              sectionKey="cadastros"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

 {openSection === "cadastros" && (
              <>
                <Item
                  title="Janela Principal"
                  to="/JanelaPrincipal"
                  icon={<PrecisionManufacturingIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Relatório de Inspeção"
                  to="/contacts"
                  icon={<CRIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Relatório de Não Conformidade"
                  to="/invoices"
                  icon={<ReceiptOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Relatório de Reparo"
                  to="/roscas-cr"
                  icon={<ReceiptOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}





            <SectionTitle
              title="Caldeira de Recuperação"
              sectionKey="caldeiraRecuperacao"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

            {openSection === "caldeiraRecuperacao" && (
              <>
                <Item
                  title="Caldeira de Recuperação"
                  to="/CR"
                  icon={<PrecisionManufacturingIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Vasos CR"
                  to="/contacts"
                  icon={<CRIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="ATM CR"
                  to="/invoices"
                  icon={<ReceiptOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Roscas CR"
                  to="/roscas-cr"
                  icon={<ReceiptOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}

            <SectionTitle
              title="Caldeira de Força"
              sectionKey="caldeiraForca"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

            {openSection === "caldeiraForca" && (
              <>
                <Item
                  title="Caldeira de Força"
                  to="/form"
                  icon={<PersonOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}

            <SectionTitle
              title="Digestor"
              sectionKey="digestor"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

            {openSection === "digestor" && (
              <>
                <Item
                  title="Digestor"
                  to="/digestor"
                  icon={<CalendarTodayOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Linha de Fibras"
                  to="/faq"
                  icon={<HelpOutlineOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Rosca Transportadora"
                  to="/rosca-transportadora"
                  icon={<HelpOutlineOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}

            <SectionTitle
              title="Forno de Cal"
              sectionKey="fornoCal"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

            {openSection === "fornoCal" && (
              <>
                <Item
                  title="Forno de Cal"
                  to="/bar"
                  icon={<BarChartOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}

            <SectionTitle
              title="Turbo Gerador"
              sectionKey="turboGerador"
              openSection={openSection}
              toggleSection={toggleSection}
              isCollapsed={isCollapsed}
              colors={colors}
            />

            {openSection === "turboGerador" && (
              <>
                <Item
                  title="Turbo Gerador"
                  to="/pie"
                  icon={<PieChartOutlineOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Line Chart"
                  to="/line"
                  icon={<TimelineOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />

                <Item
                  title="Geography Chart"
                  to="/geography"
                  icon={<MapOutlinedIcon />}
                  selected={selected}
                  setSelected={setSelected}
                  isCollapsed={isCollapsed}
                />
              </>
            )}
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;