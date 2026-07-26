import { useState } from "react";
import {
  ProSidebar,
  Menu,
  MenuItem,
} from "react-pro-sidebar";

import "react-pro-sidebar/dist/css/styles.css";

import {
  Box,
  IconButton,
  Typography,
  Tooltip,
} from "@mui/material";

import { Link } from "react-router-dom";

// ==========================================================
// ÍCONES PRINCIPAIS
// ==========================================================

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import MenuOpenRoundedIcon from "@mui/icons-material/MenuOpenRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";

// ==========================================================
// ÍCONES - CADASTRO / RELATÓRIOS
// ==========================================================

import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded";
import BuildCircleRoundedIcon from "@mui/icons-material/BuildCircleRounded";

// ==========================================================
// ÍCONES - CALDEIRA DE RECUPERAÇÃO
// ==========================================================

import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import PrecisionManufacturingRoundedIcon from "@mui/icons-material/PrecisionManufacturingRounded";
import PropaneTankRoundedIcon from "@mui/icons-material/PropaneTankRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import SettingsSuggestRoundedIcon from "@mui/icons-material/SettingsSuggestRounded";

// ==========================================================
// ÍCONES - DEMAIS ÁREAS
// ==========================================================

import WhatshotRoundedIcon from "@mui/icons-material/WhatshotRounded";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";

// ==========================================================
// CORES
// ==========================================================

const SIDEBAR_WIDTH = "270px";
const SIDEBAR_COLLAPSED_WIDTH = "76px";

const SIDEBAR_BG = "#0b1728";
const SIDEBAR_BG_2 = "#0f1e33";

const BLUE = "#1683ff";
const CYAN = "#22d3ee";
const GREEN = "#38e65c";
const RED = "#ff4d57";
const PURPLE = "#9b5de5";
const ORANGE = "#ff7a00";
const YELLOW = "#ffc928";

const TEXT_MAIN = "#ffffff";
const TEXT_SECONDARY = "#b7c4d6";
const TEXT_SECTION = "#7fa8da";

const BORDER = "#274566";
const BORDER_SOFT = "rgba(84, 125, 167, 0.24)";

// ==========================================================
// ITEM DO MENU
// ==========================================================

const Item = ({
  title,
  to,
  icon,
  selected,
  setSelected,
  isCollapsed,
}) => {
  const ativo = selected === title;

  const content = (
    <MenuItem
      active={ativo}
      onClick={() => setSelected(title)}
      icon={icon}
      style={{
        color: ativo ? TEXT_MAIN : TEXT_SECONDARY,
      }}
    >
      {!isCollapsed && (
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: ativo ? 700 : 500,
            whiteSpace: "normal",
            wordBreak: "break-word",
            lineHeight: 1.25,
          }}
        >
          {title}
        </Typography>
      )}

      <Link to={to} />
    </MenuItem>
  );

  if (!isCollapsed) {
    return content;
  }

  return (
    <Tooltip
      title={title}
      placement="right"
      arrow
    >
      <Box>{content}</Box>
    </Tooltip>
  );
};

// ==========================================================
// TÍTULO DA SEÇÃO
// ==========================================================

const SectionTitle = ({
  title,
  sectionKey,
  openSection,
  toggleSection,
  isCollapsed,
  icon,
  color = BLUE,
}) => {
  const isOpen = openSection === sectionKey;

  // ----------------------------------------------------------
  // MODO RECOLHIDO:
  // mostra somente o ícone da seção.
  // ----------------------------------------------------------
  if (isCollapsed) {
    return (
      <Tooltip
        title={title}
        placement="right"
        arrow
      >
        <Box
          onClick={() => toggleSection(sectionKey)}
          sx={{
            width: "48px",
            height: "48px",

            mx: "auto",
            my: "4px",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            borderRadius: "10px",

            cursor: "pointer",

            color,

            backgroundColor: isOpen
              ? "rgba(22, 131, 255, 0.14)"
              : "rgba(255,255,255,0.02)",

            border: isOpen
              ? `1px solid rgba(22,131,255,0.28)`
              : "1px solid transparent",

            transition: "all 0.2s ease",

            "&:hover": {
              backgroundColor:
                "rgba(22, 131, 255, 0.12)",

              borderColor:
                "rgba(22,131,255,0.22)",
            },

            "& svg": {
              fontSize: "20px",
            },
          }}
        >
          {icon}
        </Box>
      </Tooltip>
    );
  }

  // ----------------------------------------------------------
  // MODO ABERTO
  // ----------------------------------------------------------
  return (
    <Box
      onClick={() => toggleSection(sectionKey)}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",

        minHeight: "42px",

        mx: "8px",
        mt: "7px",
        mb: "3px",

        px: "11px",

        borderRadius: "9px",

        cursor: "pointer",
        userSelect: "none",

        color: isOpen ? color : TEXT_SECTION,

        backgroundColor: isOpen
          ? "rgba(22, 131, 255, 0.055)"
          : "rgba(255,255,255,0.012)",

        border: isOpen
          ? `1px solid ${BORDER_SOFT}`
          : "1px solid transparent",

        transition: "all 0.2s ease",

        "&:hover": {
          color,
          backgroundColor:
            "rgba(22, 131, 255, 0.07)",
          borderColor: BORDER_SOFT,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color,

            "& svg": {
              fontSize: "18px",
            },
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "0.25px",
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      </Box>

      {isOpen ? (
        <KeyboardArrowDownRoundedIcon
          sx={{
            fontSize: "18px",
            color,
          }}
        />
      ) : (
        <KeyboardArrowRightRoundedIcon
          sx={{
            fontSize: "18px",
            color: "#89a6c6",
          }}
        />
      )}
    </Box>
  );
};

// ==========================================================
// SIDEBAR
// ==========================================================

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  // Mantém apenas uma seção expandida por vez.
  const [openSection, setOpenSection] =
    useState("cadastros");

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  const toggleSection = (section) => {
    setOpenSection((prev) =>
      prev === section ? "" : section
    );
  };

  const itemProps = {
    selected,
    setSelected,
    isCollapsed,
  };

  return (
    <Box
      sx={{
        width: isCollapsed
          ? SIDEBAR_COLLAPSED_WIDTH
          : SIDEBAR_WIDTH,

        minWidth: isCollapsed
          ? SIDEBAR_COLLAPSED_WIDTH
          : SIDEBAR_WIDTH,

        minHeight: "100vh",
        height: "auto",

        alignSelf: "stretch",
        flexShrink: 0,

        overflow: "hidden",

        color: TEXT_MAIN,

        background:
          `linear-gradient(
            180deg,
            ${SIDEBAR_BG_2} 0%,
            ${SIDEBAR_BG} 100%
          )`,

        borderRight:
          `1px solid ${BORDER}`,

        transition:
          "width 0.3s ease, min-width 0.3s ease",

        // ===================================================
        // PRO SIDEBAR
        // ===================================================

        "& .pro-sidebar": {
          width: "100% !important",
          minWidth: "100% !important",

          height: "100% !important",
          minHeight: "100vh !important",

          position: "relative !important",

          background:
            "transparent !important",

          transition:
            "all 0.3s ease !important",
        },

        "& .pro-sidebar-inner": {
          width: "100% !important",

          minHeight: "100vh !important",
          height: "100% !important",

          background:
            `linear-gradient(
              180deg,
              ${SIDEBAR_BG_2} 0%,
              ${SIDEBAR_BG} 100%
            ) !important`,
        },

        "& .pro-sidebar-layout": {
          width: "100% !important",

          minHeight: "100vh !important",
          height: "auto !important",

          overflowX:
            "hidden !important",

          overflowY:
            "auto !important",

          paddingBottom:
            "28px !important",

          scrollbarWidth: "thin",

          scrollbarColor:
            "#36516f transparent",

          "&::-webkit-scrollbar": {
            width: "5px",
          },

          "&::-webkit-scrollbar-track": {
            background:
              "transparent",
          },

          "&::-webkit-scrollbar-thumb": {
            backgroundColor:
              "#36516f",

            borderRadius:
              "10px",
          },

          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor:
              BLUE,
          },
        },

        // ===================================================
        // MENU NORMAL
        // ===================================================

        "& .pro-menu": {
          paddingTop:
            "4px !important",
        },

        "& .pro-menu-item": {
          height:
            "auto !important",

          color:
            `${TEXT_SECONDARY} !important`,

          transition:
            "all 0.2s ease",
        },

        "& .pro-inner-item": {
          minHeight: "44px",

          display: "flex",

          alignItems: "center",

          padding:
            "8px 14px !important",

          margin:
            "3px 8px !important",

          borderRadius:
            "10px",

          transition:
            "background-color 0.2s ease, color 0.2s ease, transform 0.2s ease",

          position: "relative",
        },

        "& .pro-inner-item:hover": {
          color:
            "#ffffff !important",

          background:
            "linear-gradient(90deg, rgba(22,131,255,0.10), rgba(22,131,255,0.045)) !important",

          transform:
            "translateX(2px)",
        },

        "& .pro-menu-item.active": {
          color:
            "#ffffff !important",
        },

        "& .pro-menu-item.active .pro-inner-item": {
          color:
            "#ffffff !important",

          background:
            "linear-gradient(90deg, rgba(22,131,255,0.22), rgba(22,131,255,0.10)) !important",

          boxShadow:
            "inset 3px 0 0 #1683ff, 0 5px 14px rgba(0,0,0,0.14)",
        },

        // Cada ícone mantém a cor definida no componente.
        "& .pro-icon-wrapper": {
          minWidth:
            "34px !important",

          backgroundColor:
            "transparent !important",

          transition:
            "all 0.2s ease",
        },

        "& .pro-item-content": {
          whiteSpace:
            "normal !important",

          overflow:
            "hidden !important",

          textOverflow:
            "ellipsis !important",
        },

        // ===================================================
        // MODO RECOLHIDO
        // ===================================================

        "& .pro-sidebar.collapsed": {
          width:
            `${SIDEBAR_COLLAPSED_WIDTH} !important`,

          minWidth:
            `${SIDEBAR_COLLAPSED_WIDTH} !important`,
        },

        "& .pro-sidebar.collapsed .pro-menu": {
          width:
            "100% !important",

          padding:
            "4px 0 !important",
        },

        "& .pro-sidebar.collapsed .pro-menu-item": {
          width:
            "100% !important",

          minWidth:
            "100% !important",
        },

        "& .pro-sidebar.collapsed .pro-inner-item": {
          width:
            "48px !important",

          minWidth:
            "48px !important",

          height:
            "48px !important",

          minHeight:
            "48px !important",

          margin:
            "4px auto !important",

          padding:
            "0 !important",

          display:
            "flex !important",

          justifyContent:
            "center !important",

          alignItems:
            "center !important",

          borderRadius:
            "10px !important",

          transform:
            "none !important",

          boxSizing:
            "border-box !important",
        },

        "& .pro-sidebar.collapsed .pro-icon-wrapper": {
          width:
            "48px !important",

          minWidth:
            "48px !important",

          height:
            "48px !important",

          margin:
            "0 !important",

          padding:
            "0 !important",

          display:
            "flex !important",

          justifyContent:
            "center !important",

          alignItems:
            "center !important",

          background:
            "transparent !important",
        },

        "& .pro-sidebar.collapsed .pro-icon": {
          width:
            "100% !important",

          height:
            "100% !important",

          display:
            "flex !important",

          justifyContent:
            "center !important",

          alignItems:
            "center !important",
        },

        "& .pro-sidebar.collapsed .pro-item-content": {
          display:
            "none !important",

          width:
            "0 !important",

          minWidth:
            "0 !important",
        },

        "& .pro-sidebar.collapsed .pro-menu-item.active .pro-inner-item":
          {
            background:
              "linear-gradient(135deg, rgba(22,131,255,0.25), rgba(22,131,255,0.12)) !important",

            boxShadow:
              "inset 3px 0 0 #1683ff !important",
          },

        "& .pro-sidebar.collapsed .pro-inner-item:hover": {
          transform:
            "none !important",

          background:
            "rgba(22,131,255,0.12) !important",
        },
      }}
    >
      <ProSidebar
        collapsed={isCollapsed}
        width={SIDEBAR_WIDTH}
        collapsedWidth={SIDEBAR_COLLAPSED_WIDTH}
      >
        <Menu iconShape="square">

          {/* =================================================
              CABEÇALHO
          ================================================= */}

          <MenuItem
            onClick={toggleSidebar}
            icon={
              isCollapsed ? (
                <MenuOpenRoundedIcon
                  sx={{
                    color:
                      `${BLUE} !important`,
                  }}
                />
              ) : undefined
            }
            style={{
              margin:
                "8px 0 8px 0",

              color:
                TEXT_MAIN,
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"

                justifyContent=
                  "space-between"

                alignItems=
                  "center"

                width="100%"

                px="6px"
              >
                <Box
                  sx={{
                    display:
                      "flex",

                    alignItems:
                      "center",

                    gap: 1.15,
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,

                      display:
                        "flex",

                      alignItems:
                        "center",

                      justifyContent:
                        "center",

                      borderRadius:
                        "9px",

                      background:
                        "linear-gradient(135deg, #1683ff, #26b5ff)",

                      color:
                        "#ffffff",

                      fontWeight:
                        900,

                      fontSize:
                        "18px",

                      boxShadow:
                        "0 5px 14px rgba(22,131,255,0.25)",
                    }}
                  >
                    A
                  </Box>

                  <Typography
                    sx={{
                      color:
                        TEXT_MAIN,

                      fontSize:
                        "18px",

                      fontWeight:
                        800,

                      letterSpacing:
                        "0.6px",
                    }}
                  >
                    ADMINIS
                  </Typography>
                </Box>

                <IconButton
                  size="small"

                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSidebar();
                  }}

                  sx={{
                    width: 34,
                    height: 34,

                    color:
                      "#d8e4f2",

                    border:
                      `1px solid ${BORDER}`,

                    borderRadius:
                      "9px",

                    backgroundColor:
                      "rgba(255,255,255,0.025)",

                    "&:hover": {
                      color:
                        BLUE,

                      backgroundColor:
                        "rgba(22,131,255,0.10)",
                    },
                  }}
                >
                  <MenuOpenRoundedIcon
                    fontSize="small"
                  />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {/* =================================================
              PERFIL
          ================================================= */}

          {!isCollapsed && (
            <Box
              sx={{
                mx: 1.3,
                mb: 2,
                mt: 1,

                px: 1.4,
                py: 1.5,

                display:
                  "flex",

                alignItems:
                  "center",

                gap: 1.4,

                borderRadius:
                  "12px",

                background:
                  "linear-gradient(135deg, rgba(27,47,76,0.92), rgba(18,34,57,0.92))",

                border:
                  `1px solid ${BORDER_SOFT}`,

                boxShadow:
                  "0 7px 20px rgba(0,0,0,0.12)",
              }}
            >
              <Box
                sx={{
                  position:
                    "relative",

                  flexShrink:
                    0,
                }}
              >
                <Box
                  sx={{
                    width: 66,
                    height: 66,

                    p: "3px",

                    borderRadius:
                      "50%",

                    background:
                      "linear-gradient(135deg, #1683ff, #22d3ee)",

                    boxShadow:
                      "0 0 0 3px rgba(22,131,255,0.08)",
                  }}
                >
                  <img
                    alt="profile-user"

                    src=
                      "../../assets/user1.png"

                    style={{
                      width:
                        "60px",

                      height:
                        "60px",

                      display:
                        "block",

                      borderRadius:
                        "50%",

                      objectFit:
                        "cover",

                      margin: 0,

                      border:
                        `2px solid ${SIDEBAR_BG}`,
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    position:
                      "absolute",

                    right: 0,
                    bottom: 2,

                    width: 13,
                    height: 13,

                    borderRadius:
                      "50%",

                    backgroundColor:
                      "#21d866",

                    border:
                      `2px solid ${SIDEBAR_BG}`,

                    boxShadow:
                      "0 0 0 2px rgba(33,216,102,0.15)",
                  }}
                />
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <Typography
                  sx={{
                    color:
                      TEXT_MAIN,

                    fontSize:
                      "15px",

                    fontWeight:
                      800,

                    whiteSpace:
                      "nowrap",

                    overflow:
                      "hidden",

                    textOverflow:
                      "ellipsis",
                  }}
                >
                  Márcio Oliveira
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,

                    color:
                      "#37e36d",

                    fontSize:
                      "11px",

                    fontWeight:
                      600,
                  }}
                >
                  Administrador
                </Typography>
              </Box>
            </Box>
          )}

          {/* =================================================
              MENU PRINCIPAL
          ================================================= */}

          <Box
            sx={{
              px:
                isCollapsed
                  ? 0
                  : 0.35,

              pb: 4,
            }}
          >

            {/* DASHBOARD */}

            <Item
              title="Dashboard"

              to="/"

              icon={
                <HomeRoundedIcon
                  sx={{
                    color:
                      `${BLUE} !important`,
                  }}
                />
              }

              {...itemProps}
            />

            {/* =================================================
                CADASTRO
            ================================================= */}

            <SectionTitle
              title="CADASTRO"

              sectionKey=
                "cadastros"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <AppsOutlinedIcon />
              }

              color={BLUE}
            />

            {openSection ===
              "cadastros" && (
              <>
                <Item
                  title=
                    "Janela Prestador"

                  to=
                    "/JanelaPrestador"

                  icon={
                    <EngineeringRoundedIcon
                      sx={{
                        color:
                          "#9fb4ca !important",
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Relatório de Inspeção (RI)"

                  to="/RI"

                  icon={
                    <FactCheckRoundedIcon
                      sx={{
                        color:
                          `${BLUE} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Relatório de Não Conformidade (RNC)"

                  to="/RNC"

                  icon={
                    <ReportProblemRoundedIcon
                      sx={{
                        color:
                          `${RED} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Relatório de Reparo (RR)"

                  to="/RR"

                  icon={
                    <BuildCircleRoundedIcon
                      sx={{
                        color:
                          `${GREEN} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />
              </>
            )}

            {/* =================================================
                CALDEIRA DE RECUPERAÇÃO
            ================================================= */}

            <SectionTitle
              title=
                "CALDEIRA DE RECUPERAÇÃO"

              sectionKey=
                "caldeiraRecuperacao"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <FactoryOutlinedIcon />
              }

              color={BLUE}
            />

            {openSection ===
              "caldeiraRecuperacao" && (
              <>
                <Item
                  title=
                    "Caldeira de Recuperação"

                  to="/CR"

                  icon={
                    <PrecisionManufacturingRoundedIcon
                      sx={{
                        color:
                          `${BLUE} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Vasos CR"

                  to="/contacts"

                  icon={
                    <PropaneTankRoundedIcon
                      sx={{
                        color:
                          `${CYAN} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title="ATM CR"

                  to="/invoices1"

                  icon={
                    <AccountTreeRoundedIcon
                      sx={{
                        color:
                          `${PURPLE} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Roscas CR"

                  to="/roscas-cr"

                  icon={
                    <SettingsSuggestRoundedIcon
                      sx={{
                        color:
                          `${GREEN} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />
              </>
            )}

            {/* =================================================
                CALDEIRA DE FORÇA
            ================================================= */}

            <SectionTitle
              title=
                "CALDEIRA DE FORÇA"

              sectionKey=
                "caldeiraForca"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <WhatshotRoundedIcon />
              }

              color={ORANGE}
            />

            {openSection ===
              "caldeiraForca" && (
              <Item
                title=
                  "Caldeira de Força"

                to="/CF"

                icon={
                  <WhatshotRoundedIcon
                    sx={{
                      color:
                        `${ORANGE} !important`,
                    }}
                  />
                }

                {...itemProps}
              />
            )}

            {/* =================================================
                DIGESTOR
            ================================================= */}

            <SectionTitle
              title="DIGESTOR"

              sectionKey=
                "digestor"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <SpaOutlinedIcon />
              }

              color={GREEN}
            />

            {openSection ===
              "digestor" && (
              <>
                <Item
                  title=
                    "Digestor"

                  to="/digestor"

                  icon={
                    <SpaOutlinedIcon
                      sx={{
                        color:
                          `${GREEN} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Linha de Fibras"

                  to="/faq1"

                  icon={
                    <TimelineRoundedIcon
                      sx={{
                        color:
                          "#7cc4ff !important",
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Rosca Transportadora"

                  to=
                    "/rosca-transportadora"

                  icon={
                    <SettingsSuggestRoundedIcon
                      sx={{
                        color:
                          "#56d6ff !important",
                      }}
                    />
                  }

                  {...itemProps}
                />
              </>
            )}

            {/* =================================================
                FORNO DE CAL
            ================================================= */}

            <SectionTitle
              title=
                "FORNO DE CAL"

              sectionKey=
                "fornoCal"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <LocalFireDepartmentRoundedIcon />
              }

              color={YELLOW}
            />

            {openSection ===
              "fornoCal" && (
              <Item
                title=
                  "Forno de Cal"

                to="/fornocal"

                icon={
                  <LocalFireDepartmentRoundedIcon
                    sx={{
                      color:
                        `${YELLOW} !important`,
                    }}
                  />
                }

                {...itemProps}
              />
            )}

            {/* =================================================
                TURBO GERADOR
            ================================================= */}

            <SectionTitle
              title=
                "TURBO GERADOR"

              sectionKey=
                "turboGerador"

              openSection={
                openSection
              }

              toggleSection={
                toggleSection
              }

              isCollapsed={
                isCollapsed
              }

              icon={
                <ElectricBoltRoundedIcon />
              }

              color={CYAN}
            />

            {openSection ===
              "turboGerador" && (
              <>
                <Item
                  title=
                    "Turbo Gerador"

                  to="/pie"

                  icon={
                    <ElectricBoltRoundedIcon
                      sx={{
                        color:
                          `${CYAN} !important`,
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Line Chart"

                  to="/line"

                  icon={
                    <TimelineRoundedIcon
                      sx={{
                        color:
                          "#60a5fa !important",
                      }}
                    />
                  }

                  {...itemProps}
                />

                <Item
                  title=
                    "Geography Chart"

                  to="/geography"

                  icon={
                    <PublicRoundedIcon
                      sx={{
                        color:
                          "#5eead4 !important",
                      }}
                    />
                  }

                  {...itemProps}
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