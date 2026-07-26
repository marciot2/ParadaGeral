import { Box, IconButton, useTheme } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";

import InputBase from "@mui/material/InputBase";

import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";

const Topbar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const colorMode = useContext(ColorModeContext);

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      px={2}
      py={1.2}
      sx={{
        width: "100%",
        minHeight: "58px",
        boxSizing: "border-box",

        backgroundColor:
          theme.palette.mode === "dark"
            ? "#111c2e"
            : "#f4f6f8",

        borderBottom:
          theme.palette.mode === "dark"
            ? "1px solid #263a55"
            : "1px solid #d9dee5",

        color:
          theme.palette.mode === "dark"
            ? "#ffffff"
            : "#172033",

        transition:
          "background-color 0.25s ease, color 0.25s ease",
      }}
    >
      {/* =========================================
          PESQUISA
      ========================================== */}

      <Box
        display="flex"
        alignItems="center"
        sx={{
          width: {
            xs: "200px",
            sm: "280px",
            md: "330px",
          },

          height: "38px",

          backgroundColor:
            theme.palette.mode === "dark"
              ? "#18263d"
              : "#ffffff",

          border:
            theme.palette.mode === "dark"
              ? "1px solid #304969"
              : "1px solid #d6dbe2",

          borderRadius: "7px",

          transition: "border-color 0.2s ease",

          "&:focus-within": {
            borderColor: "#1683ff",
          },
        }}
      >
        <InputBase
          placeholder="Pesquisar"
          sx={{
            ml: 1.5,
            flex: 1,

            color:
              theme.palette.mode === "dark"
                ? "#f4f7fb"
                : "#172033",

            fontSize: "13px",

            "& input::placeholder": {
              color:
                theme.palette.mode === "dark"
                  ? "#8898ae"
                  : "#7a8494",

              opacity: 1,
            },
          }}
        />

        <IconButton
          type="button"
          size="small"
          sx={{
            mr: 0.5,

            color:
              theme.palette.mode === "dark"
                ? "#b9c5d6"
                : "#536071",

            "&:hover": {
              color: "#1683ff",

              backgroundColor:
                "rgba(22, 131, 255, 0.10)",
            },
          }}
        >
          <SearchIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* =========================================
          AÇÕES DO TOPO
      ========================================== */}

      <Box
        display="flex"
        alignItems="center"
        gap={0.3}
      >
        <IconButton
          onClick={colorMode.toggleColorMode}
          sx={{
            color:
              theme.palette.mode === "dark"
                ? "#d6dfeb"
                : "#445064",

            "&:hover": {
              color: "#1683ff",
              backgroundColor:
                "rgba(22, 131, 255, 0.10)",
            },
          }}
        >
          {theme.palette.mode === "dark" ? (
            <LightModeOutlinedIcon fontSize="small" />
          ) : (
            <DarkModeOutlinedIcon fontSize="small" />
          )}
        </IconButton>

        <IconButton
          sx={{
            color:
              theme.palette.mode === "dark"
                ? "#d6dfeb"
                : "#445064",

            "&:hover": {
              color: "#1683ff",
              backgroundColor:
                "rgba(22, 131, 255, 0.10)",
            },
          }}
        >
          <NotificationsOutlinedIcon fontSize="small" />
        </IconButton>

        <IconButton
          sx={{
            color:
              theme.palette.mode === "dark"
                ? "#d6dfeb"
                : "#445064",

            "&:hover": {
              color: "#1683ff",
              backgroundColor:
                "rgba(22, 131, 255, 0.10)",
            },
          }}
        >
          <SettingsOutlinedIcon fontSize="small" />
        </IconButton>

        <IconButton
          sx={{
            color:
              theme.palette.mode === "dark"
                ? "#d6dfeb"
                : "#445064",

            "&:hover": {
              color: "#1683ff",
              backgroundColor:
                "rgba(22, 131, 255, 0.10)",
            },
          }}
        >
          <PersonOutlinedIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Topbar;