 import { useEffect, useMemo, useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import BuildCircleOutlinedIcon from "@mui/icons-material/BuildCircleOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

import { BACKEND } from "../../config";

// ==========================================================
// TIPOS
// ==========================================================

type TipoRelatorio = "RI" | "RNC" | "RR";

interface DadosExcel {
  idDadosExcel: number;
  tag: string;
  equipamento: string;
  denominacao: string;
  noTAG?: string;
}

interface Relatorio {
  idRelatorioInspecao?: number;
  idRelatorioNaoConformidade?: number;
  idRelatorioReparo?: number;

  tipoRelatorio?: TipoRelatorio | null;

  equipamento?: string | null;
  area?: string | null;
  denominacao?: string | null;
  noTAG?: string | null;
  tag?: string | null;
  numero?: string | null;

  idGrid?: string;
  equipamentoView?: string | null;
}

// ==========================================================
// HELPERS
// ==========================================================

const inferTipoRelatorio = (
  row: Relatorio
): TipoRelatorio | undefined => {
  if (
    row.tipoRelatorio === "RI" ||
    row.tipoRelatorio === "RNC" ||
    row.tipoRelatorio === "RR"
  ) {
    return row.tipoRelatorio;
  }

  if (row.idRelatorioInspecao != null) return "RI";
  if (row.idRelatorioNaoConformidade != null) return "RNC";
  if (row.idRelatorioReparo != null) return "RR";

  return undefined;
};

const resolveIdDoRelatorio = (
  row: Relatorio,
  tipo: TipoRelatorio | undefined
): number | undefined => {
  switch (tipo) {
    case "RI":
      return row.idRelatorioInspecao;

    case "RNC":
      return row.idRelatorioNaoConformidade;

    case "RR":
      return row.idRelatorioReparo;

    default:
      return undefined;
  }
};

const normalizarRelatoriosDisponiveis = (
  raw: any
): Relatorio[] => {
  const flat: any[] = Array.isArray(raw) ? raw.flat() : [];

  return flat.map((item, idx) => {
    const { id, ...resto } = item ?? {};

    const tipo = inferTipoRelatorio(resto);
    const idDoRel = resolveIdDoRelatorio(resto, tipo);

    const idGrid = `${
      tipo ?? "X"
    }-${idDoRel ?? `fallback-${idx}`}`;

    const equipamentoView = (() => {
      if (tipo === "RI") {
        return resto.equipamento ?? resto.area ?? null;
      }

      if (tipo === "RNC" || tipo === "RR") {
        return resto.area ?? resto.equipamento ?? null;
      }

      return resto.equipamento ?? resto.area ?? null;
    })();

    return {
      ...resto,
      tipoRelatorio: tipo,
      idGrid,
      equipamentoView,
    } as Relatorio;
  });
};

// ==========================================================
// CARD RESUMO
// ==========================================================

interface SummaryCardProps {
  titulo: string;
  valor: number;
  descricao: string;
  icon: React.ReactNode;
}

const SummaryCard = ({
  titulo,
  valor,
  descricao,
  icon,
}: SummaryCardProps) => {
  return (
    <Card
      sx={{
        flex: "1 1 200px",
        minWidth: 190,
        height: 105,
        borderRadius: 2,
        border: "1px solid rgba(255,255,255,0.08)",
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
      }}
    >
      <CardContent
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(104,112,250,0.18)",
            color: "#8c96ff",
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography
            variant="body2"
            sx={{ opacity: 0.8 }}
          >
            {titulo}
          </Typography>

          <Typography
            variant="h4"
            fontWeight={700}
            sx={{ lineHeight: 1.1 }}
          >
            {valor}
          </Typography>

          <Typography
            variant="caption"
            sx={{ opacity: 0.65 }}
          >
            {descricao}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

// ==========================================================
// COMPONENTE PRINCIPAL
// ==========================================================

const JanelaPrestador: React.FC = () => {
  const [selectedId, setSelectedId] =
    useState<number>();

  const [tableData, setTableData] = useState<
    DadosExcel[]
  >([]);

  const [selectedReport, setSelectedReport] =
    useState<Relatorio[]>([]);

  const [btnRC, setBtnRC] =
    useState<boolean>(false);

  const [btnRNC, setBtnRNC] =
    useState<boolean>(false);

  const [btnRI, setBtnRI] =
    useState<boolean>(false);

  const [ultimaAtualizacao, setUltimaAtualizacao] =
    useState<Date | null>(null);

  // ========================================================
  // SELEÇÃO DO EQUIPAMENTO
  // ========================================================

  const handleTabelaDadosRelatorio = (
    ids: number
  ) => {
    setSelectedId(ids);

    setBtnRC(true);
    setBtnRI(true);
    setBtnRNC(true);
  };

  // ========================================================
  // ABRIR RELATÓRIOS
  // ========================================================

  const abrirRI = () => {
    if (selectedId) {
      window.open(
        `https://eldorado.pg2025.com.br/prestador/Ri/${selectedId}`,
        "_blank"
      );
    } else {
      alert(
        "Selecione um registro na tabela acima para prosseguir"
      );
    }
  };

  const abrirRR = () => {
    if (selectedId) {
      window.open(
        `https://eldorado.pg2025.com.br/prestador/RR/${selectedId}`,
        "_blank"
      );
    } else {
      alert(
        "Selecione um registro na tabela acima para prosseguir"
      );
    }
  };

  const abrirRNC = () => {
    if (selectedId) {
      window.open(
        `https://eldorado.pg2025.com.br/prestador/RNC/${selectedId}`,
        "_blank"
      );
    } else {
      alert(
        "Selecione um registro na tabela acima para prosseguir"
      );
    }
  };

  // ========================================================
  // CARREGAMENTO
  // ========================================================

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const responseDados = await fetch(
          `${BACKEND}/dadosExcel/listarTodos`
        );

        if (!responseDados.ok) {
          throw new Error(
            `Erro HTTP DadosExcel: ${responseDados.status}`
          );
        }

        const dados: DadosExcel[] =
          await responseDados.json();

        setTableData(dados);

        const responseRelatorios = await fetch(
          `${BACKEND}/dadosExcel/relatoriosDisponiveis`
        );

        if (!responseRelatorios.ok) {
          throw new Error(
            `Erro HTTP Relatórios: ${responseRelatorios.status}`
          );
        }

        const relatorios =
          await responseRelatorios.json();

        setSelectedReport(
          normalizarRelatoriosDisponiveis(
            relatorios
          )
        );

        setUltimaAtualizacao(new Date());
      } catch (error) {
        console.error(
          "Erro ao carregar dados:",
          error
        );
      }
    };

    carregarDados();
  }, []);

  // ========================================================
  // CONTADORES
  // ========================================================

  const totalTAGs = useMemo(() => {
    const tags = new Set(
      tableData
        .map((item) => item.tag)
        .filter(Boolean)
    );

    return tags.size;
  }, [tableData]);

  const totalRI = useMemo(
    () =>
      selectedReport.filter(
        (item) =>
          inferTipoRelatorio(item) === "RI"
      ).length,
    [selectedReport]
  );

  const totalRNC = useMemo(
    () =>
      selectedReport.filter(
        (item) =>
          inferTipoRelatorio(item) === "RNC"
      ).length,
    [selectedReport]
  );

  const totalRR = useMemo(
    () =>
      selectedReport.filter(
        (item) =>
          inferTipoRelatorio(item) === "RR"
      ).length,
    [selectedReport]
  );

  // ========================================================
  // COLUNAS GRID 1
  // ========================================================

  const columnsDadosPG: GridColDef<DadosExcel>[] =
    [
      {
        field: "idDadosExcel",
        headerName: "ID",
        flex: 0.5,
        minWidth: 70,
      },

      {
        field: "tag",
        headerName: "TAG",
        flex: 0.8,
        minWidth: 120,
      },

      {
        field: "noTAG",
        headerName: "noTAG",
        flex: 0.9,
        minWidth: 130,
      },

      {
        field: "equipamento",
        headerName: "Equipamento",
        flex: 1.4,
        minWidth: 200,
      },

      {
        field: "denominacao",
        headerName: "Denominação",
        flex: 1.5,
        minWidth: 220,
      },

      {
        field: "actions",
        headerName: "Ações",
        minWidth: 150,
        flex: 0.7,
        sortable: false,
        filterable: false,

        renderCell: (params) => (
          <Button
            variant="contained"
            size="small"
            onClick={() =>
              handleTabelaDadosRelatorio(
                params.row.idDadosExcel
              )
            }
            sx={{
              borderRadius: 1.5,
              textTransform: "none",
            }}
          >
            Selecionar
          </Button>
        ),
      },
    ];

  // ========================================================
  // COLUNAS GRID 2
  // ========================================================

  const columnsDadosRel: GridColDef<Relatorio>[] =
    [
      {
        field: "tipoRelatorio",
        headerName: "Tipo",
        minWidth: 100,
        flex: 0.5,

        renderCell: (params) => {
          const tipo =
            inferTipoRelatorio(params.row);

          if (!tipo) return "-";

          const color =
            tipo === "RI"
              ? "success"
              : tipo === "RNC"
              ? "error"
              : "primary";

          return (
            <Chip
              label={tipo}
              color={color}
              size="small"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
          );
        },
      },

      {
        field: "tag",
        headerName: "TAG",
        minWidth: 130,
        flex: 0.8,
      },

      {
        field: "noTAG",
        headerName: "noTAG",
        minWidth: 140,
        flex: 0.9,
      },

      {
        field: "equipamentoView",
        headerName: "Equipamento/Área",
        minWidth: 200,
        flex: 1.4,
      },

      {
        field: "denominacao",
        headerName: "Denominação",
        minWidth: 220,
        flex: 1.5,
      },

      {
        field: "acao",
        headerName: "Ações",
        minWidth: 140,
        flex: 0.7,
        sortable: false,
        filterable: false,

        renderCell: (params) => {
          const tipo =
            inferTipoRelatorio(params.row);

          if (!tipo) return null;

          const idDoRel =
            resolveIdDoRelatorio(
              params.row,
              tipo
            );

          if (!idDoRel) return null;

          const rotas: Record<
            TipoRelatorio,
            string
          > = {
            RI: `https://eldorado.pg2025.com.br/prestador/Ris/${idDoRel}`,

            RNC: `https://eldorado.pg2025.com.br/prestador/RNCs/${idDoRel}`,

            RR: `https://eldorado.pg2025.com.br/prestador/RRs/${idDoRel}`,
          };

          return (
            <Button
              variant="contained"
              size="small"
              color={
                tipo === "RI"
                  ? "success"
                  : tipo === "RNC"
                  ? "error"
                  : "primary"
              }
              onClick={() =>
                window.open(
                  rotas[tipo],
                  "_blank"
                )
              }
              sx={{
                minWidth: 70,
                borderRadius: 1.5,
                fontWeight: 700,
              }}
            >
              {tipo}
            </Button>
          );
        },
      },
    ];

  // ========================================================
  // ESTILO DOS DATAGRIDS
  // ========================================================

  const gridStyle = {
    border: "none",

    "& .MuiDataGrid-columnHeaders": {
      borderBottom:
        "1px solid rgba(255,255,255,0.12)",
      fontWeight: 700,
    },

    "& .MuiDataGrid-cell": {
      borderBottom:
        "1px solid rgba(255,255,255,0.05)",
    },

    "& .MuiDataGrid-row:hover": {
      backgroundColor:
        "rgba(104,112,250,0.08)",
    },

    "& .MuiDataGrid-footerContainer": {
      borderTop:
        "1px solid rgba(255,255,255,0.12)",
    },
  };

  // ========================================================
  // RETURN
  // ========================================================

  return (
    <Box
      sx={{
        width: "100%",
        px: 2,
        pb: 5,
      }}
    >
      {/* ==================================================
          PAINEL SUPERIOR
      ================================================== */}

      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 2,
          borderRadius: 2,
          border:
            "1px solid rgba(255,255,255,0.08)",
          backgroundColor:
            "rgba(255,255,255,0.015)",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          mb={2}
        >
          Painel de Visão Geral
        </Typography>

        {/* CARDS */}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <SummaryCard
            titulo="Total de Equipamentos"
            valor={tableData.length}
            descricao="Cadastrados"
            icon={
              <Inventory2OutlinedIcon
                fontSize="large"
              />
            }
          />

          <SummaryCard
            titulo="Total de TAGs"
            valor={totalTAGs}
            descricao="Cadastradas"
            icon={
              <LocalOfferOutlinedIcon
                fontSize="large"
              />
            }
          />

          <SummaryCard
            titulo="RIs Incluídas"
            valor={totalRI}
            descricao="Relatórios"
            icon={
              <FactCheckOutlinedIcon
                fontSize="large"
              />
            }
          />

          <SummaryCard
            titulo="RNCs Incluídas"
            valor={totalRNC}
            descricao="Relatórios"
            icon={
              <ReportProblemOutlinedIcon
                fontSize="large"
              />
            }
          />

          <SummaryCard
            titulo="RRs Incluídas"
            valor={totalRR}
            descricao="Relatórios"
            icon={
              <BuildCircleOutlinedIcon
                fontSize="large"
              />
            }
          />
        </Box>

        {/* STATUS */}

        <Box
          sx={{
            mt: 2,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "2fr 1fr",
            },
            gap: 1.5,
          }}
        >
          <Paper
            variant="outlined"
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "transparent",
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={700}
              mb={1.5}
            >
              Status dos Processos
            </Typography>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={3}
              divider={
                <Divider
                  orientation="vertical"
                  flexItem
                />
              }
            >
              <Box>
                <Typography>
                  ⚪ Não Iniciado
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  0
                </Typography>
              </Box>

              <Box>
                <Typography>
                  🟡 Em Andamento
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  0
                </Typography>
              </Box>

              <Box>
                <Typography>
                  🔴 Não Conformidade
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  {totalRNC}
                </Typography>
              </Box>

              <Box>
                <Typography>
                  🟢 Liberado
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  {totalRR}
                </Typography>
              </Box>
            </Stack>
          </Paper>

          {/* ÚLTIMA ATUALIZAÇÃO */}

          <Paper
            variant="outlined"
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "transparent",
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={700}
              mb={1.5}
            >
              Última Atualização
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <AccessTimeOutlinedIcon />

              <Box>
                <Typography fontWeight={600}>
                  {ultimaAtualizacao
                    ? ultimaAtualizacao.toLocaleTimeString(
                        "pt-BR"
                      )
                    : "--"}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ opacity: 0.7 }}
                >
                  {ultimaAtualizacao
                    ? ultimaAtualizacao.toLocaleDateString(
                        "pt-BR"
                      )
                    : "Sem atualizações"}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Box>
      </Paper>

      {/* ==================================================
          PRIMEIRA TABELA
      ================================================== */}

      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          border:
            "1px solid rgba(255,255,255,0.10)",
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Equipamentos cadastrados
          </Typography>

          <Typography
            variant="caption"
            sx={{ opacity: 0.65 }}
          >
            Selecione um equipamento para incluir
            um novo relatório.
          </Typography>
        </Box>

        <Divider />

        <Box sx={{ height: 380 }}>
          <DataGrid
            rows={tableData}
            columns={columnsDadosPG}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            pageSizeOptions={[5, 10, 20]}
            checkboxSelection
            disableRowSelectionOnClick
            getRowId={(row) =>
              row.idDadosExcel
            }
            sx={gridStyle}
          />
        </Box>
      </Paper>

      {/* ==================================================
          BOTÕES
      ================================================== */}

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1}
        sx={{ mt: 1.5, mb: 3 }}
      >
        <Tooltip title="Incluir Relatório de Inspeção">
          <span>
            <Button
              variant="contained"
              color="success"
              startIcon={<LibraryAddIcon />}
              onClick={abrirRI}
              disabled={!btnRI}
            >
              Incluir RI
            </Button>
          </span>
        </Tooltip>

        <Tooltip title="Incluir Relatório de Não Conformidade">
          <span>
            <Button
              variant="contained"
              color="error"
              startIcon={<LibraryAddIcon />}
              onClick={abrirRNC}
              disabled={!btnRNC}
            >
              Incluir RNC
            </Button>
          </span>
        </Tooltip>

        <Tooltip title="Incluir Relatório de Reparo">
          <span>
            <Button
              variant="contained"
              color="primary"
              startIcon={<LibraryAddIcon />}
              onClick={abrirRR}
              disabled={!btnRC}
            >
              Incluir RR
            </Button>
          </span>
        </Tooltip>
      </Stack>

      {/* ==================================================
          SEGUNDA TABELA
      ================================================== */}

      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          border:
            "1px solid rgba(255,255,255,0.10)",
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Relatórios disponíveis
          </Typography>

          <Typography
            variant="caption"
            sx={{ opacity: 0.65 }}
          >
            Relatórios de inspeção, não
            conformidade e reparo.
          </Typography>
        </Box>

        <Divider />

        <Box sx={{ height: 380 }}>
          <DataGrid
            rows={selectedReport}
            columns={columnsDadosRel}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            pageSizeOptions={[5, 10, 20]}
            checkboxSelection
            disableRowSelectionOnClick
            getRowId={(row) =>
              row.idGrid as string
            }
            sx={gridStyle}
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default JanelaPrestador;