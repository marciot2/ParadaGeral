import '../../css/RR.css';
import * as React from 'react';
import '../../css/styles.css';
 
import { ptBR } from "date-fns/locale";

import DatePicker from 'react-datepicker';
import { Box, TextField, InputLabel, Select, MenuItem, FormControl, SelectChangeEvent, Input } from '@mui/material';
import Button from '@mui/material/Button';
import SaveIcon from '@mui/icons-material/Save';
import ArticleIcon from '@mui/icons-material/Article';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import TagOutlinedIcon from '@mui/icons-material/TagOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';


import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import JoditEditor from 'jodit-react';
import axios from 'axios';

import { BACKEND } from '../../config';

interface RRBase {
  denominacao: string;
  tag: string;
  empresa: string;
  equipamento: string;
  area: string;
  noTAG: string;
  numero: string;
  tipoInspecao: string;
  dataInspecao: string;
  responsavelInspecao: string;
  descricaoReparo: string;
  ensaios: string;
  status: string;
  idRelatorioReparo?: string | number;
}

export default function RelatorioPosReparo() {
  // Arquivos
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorFiles, setErrorFiles] = useState<string>('');
  const { id, idRNCs } = useParams<{ id?: string; idRNCs?: string }>(); // id = base (ex.: idDadosExcel), idRNCs = id do próprio RNC
  // Params
  // id = normalmente o id do RNC (base para carregar dados do RR)
 
const [isComboCF, setIsComboCF] = useState<boolean>(false);
  // Identificador do próprio RR (após salvar ou quando já existir)
  const [idRelatorioReparo, setIdRelatorioReparo] = useState<string>('');

  // Campos (sempre controlados)
  const [status, setStatus] = useState<string>('LIBERADO'); // único status permitido
  const [numero, setNumero] = useState<string>('');
  const [errorNumero, setErrorNumero] = useState<string>('');
const [valueCF, setValueCF] = useState<string>('');


  const [denominacao, setDenominacao] = useState<string>('');
  const [tag, setTag] = useState<string>('');
  const [noTAG, setNoTAG] = useState<string>(''); // mantido caso seja necessário enviar no upload
  const [empresa, setEmpresa] = useState<string>('');
  const [responsavelInspecao, setResponsavelInspecao] = useState<string>('');
  const [tipoInspecao, setTipoInspecao] = useState<string>('');
  const [dataInspecao, setDataInspecao] = useState<Date | null>(new Date()); // nunca undefined
  const [area, setArea] = useState<string>('');                  // fonte de verdade
  const [equipamento, setEquipamento] = useState<string>('');    // RR usa equipamento = area

  const [descricaoReparo, setDescricaoReparo] = useState<string>('.');
  const [ensaios, setEnsaios] = useState<string>('.');

  // Editores
  const editorDesc = useRef(null);
  const editorEnsaios = useRef(null);
  const joditConfig = { readonly: false };

  // --- Helpers de validação ---
  const handleNumeroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ?? '';
    setNumero(value);
    if (value.trim() === '') {
      setErrorNumero('Número não pode ser em branco ou nulo');
    } else if (!/^\d+$/.test(value)) {
      setErrorNumero('Número deve conter apenas dígitos');
    } else {
      setErrorNumero('');
    }
  };

  const handleStatusChange = (event: SelectChangeEvent) => {
    setStatus((event.target.value as string) ?? 'LIBERADO');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  // --- Arquivos (S3) ---
  const handleRefreshFile = async (idForFiles?: string) => {
    const idToUse = idForFiles ?? idRelatorioReparo;
    if (!idToUse) return;
    setLoading(true);
    setErrorFiles('');
    try {
      const response = await axios.get<string[]>(`${BACKEND}/RR/buscafile/${idToUse}`);
      setFiles(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Erro ao buscar os arquivos', err);
      setErrorFiles('Erro ao buscar os arquivos');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadS3 = async () => {
    if (!selectedFile || !idRelatorioReparo) return;

    const formData = new FormData();
    formData.append('files', selectedFile);
    formData.append('id', idRelatorioReparo);
    formData.append('tipo', 'RR');
    formData.append('tag', tag ?? '');
    formData.append('noTAG', noTAG ?? '');

    try {
      const uploadUrl = `${BACKEND}/RR/S3/salvar`;
      const response = await axios.post(uploadUrl, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (response.status === 200) {
        await handleRefreshFile(idRelatorioReparo);
      }
    } catch (error) {
      console.error('Erro no upload do arquivo:', error);
    }
  };

  // --- Persistência ---
  const saveRR = () => {
    // RR e RNC: equipamento deve ser igual a area
    const equipamentoFinal = area ?? '';
    setEquipamento(equipamentoFinal);

   let noTAGValue = noTAG;


  if (tag?.includes("CF")) {
    // Validações mínimas
    if ((status ?? '').trim() === '') return alert('Selecione um Status!!!');
    if ((numero ?? '').trim() === '' || !!errorNumero) return alert('Número do documento inválido!!!');
    if ((responsavelInspecao ?? '').trim() === '') return alert('Informe o responsável pela inspeção!!!');
    if ((descricaoReparo ?? '.').trim() === '.') return alert('Informe a descrição do reparo!!!');
    if ((ensaios ?? '.').trim() === '.') return alert('Informe os ensaios utilizados!!!');
    if ((area ?? '').trim() === '') return alert('Informe a Área!!!');


 if (noTAGValue.trim() === '') {

        alert('Selecione uma opção na lista Caldeira de Recuperação!!!');

      }

  } else {


 // Validações mínimas
    if ((status ?? '').trim() === '') return alert('Selecione um Status!!!');
    if ((numero ?? '').trim() === '' || !!errorNumero) return alert('Número do documento inválido!!!');
    if ((responsavelInspecao ?? '').trim() === '') return alert('Informe o responsável pela inspeção!!!');
    if ((descricaoReparo ?? '.').trim() === '.') return alert('Informe a descrição do reparo!!!');
    if ((ensaios ?? '.').trim() === '.') return alert('Informe os ensaios utilizados!!!');
    if ((area ?? '').trim() === '') return alert('Informe a Área!!!');


 if (noTAGValue.trim() === '') {

         noTAGValue = 'NAO_SE_APLICA';
      }




  }



    try {
      const formData = {
        
        id,                             // mantém referência base
        status,
        equipamento: equipamentoFinal,  // equipamento = area
        tag,
        idRelatorioReparo,
        numero,
        area,
        tipoInspecao,
        dataInspecao,
        noTAGValue,
        empresa,
        denominacao,
        responsavelInspecao,
        descricaoReparo,
        ensaios,
      };

      axios.put(`${BACKEND}/RRs/save`, formData).then(
        async (response) => {
          if (response.status === 200) {
           
          alert('Relatório de Reparo salvo com sucesso!!!');
            }
            
          
        },
        (error) => console.log(error)
      );
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
    }
  };



 useEffect(() => {
    const fetchFiles = async () => {
      try {
        if (idRelatorioReparo) {
          const response = await axios.get<string[]>(`${BACKEND}/RR/buscafile/${idRelatorioReparo}`);
          setFiles(Array.isArray(response.data) ? response.data : []);
        }
      } catch (error) {
        console.error('Erro ao carregar arquivos:', error);
      }
    };

    if (idRelatorioReparo) fetchFiles();

    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idRNCs, idRelatorioReparo]);











  const exportWord = () => {
    // RR e RNC: equipamento = area
    const equipamentoFinal = area ?? '';
    setEquipamento(equipamentoFinal);

    try {
      const formData = {
        id,
        status,
        area,
        denominacao,
        tipoInspecao,
        dataInspecao,
        empresa,
        tag,
        equipamento: equipamentoFinal,
        numero,
        descricaoReparo,
        ensaios,
        responsavelInspecao,
      };

      axios.post(`${BACKEND}/RR/enviar`, formData).then(
        (response) => {
          if (response.status === 200) alert('Documento gerado com sucesso!!!');
        },
        (error) => console.log(error)
      );
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
    }
  };

  const baixarWord = () => {
    axios({
      method: 'get',
      url: `${BACKEND}/downloadRR`,
      responseType: 'arraybuffer',
      timeout: 5000,
    })
      .then((response) => {
        if (response.status === 200) {
          const url = URL.createObjectURL(
            new Blob([response.data], {
              type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            })
          );
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', 'arquivo.docx');
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      })
      .catch((error) => console.error(error));
  };

  // --- Carregamento inicial por id (do RNC) ---
  useEffect(() => {
    if (id) {

     axios.get<RRBase>(`${BACKEND}/RR/carregar/${id}`)
     .then((response)=> {
          const dados = response.data as RRBase;
           
          setIdRelatorioReparo(id);
          setNumero(dados?.numero ?? '');
          setTag(dados?.tag ?? '');
          setEquipamento(dados?.area ?? '');
          setArea(dados?.area ?? '');
          setDenominacao(dados?.denominacao ?? '');
          const baseNoTAG = dados?.noTAG ?? '';
          setNoTAG(baseNoTAG);
          setValueCF(baseNoTAG);
          setResponsavelInspecao(dados?.responsavelInspecao ?? '');
          checkTagFor(dados?.tag ?? '');
          setTipoInspecao(dados?.tipoInspecao ?? '');
          setEmpresa(dados?.empresa ?? '');
          setDescricaoReparo(dados?.descricaoReparo ?? '');
          setEnsaios(dados?.ensaios ?? '');
          // idRelatorioNaoConformidade é definido após salvar
        })
        .catch((error) => console.log('Erro ao buscar dados base do RNC', error));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);





  // Desabilita combo quando for exatamente a TAG CF
  const checkTagFor = (tg: string) => {
    if (!tg) {
      setIsComboCF(false);
      return;
    }
    if (tg === '3403-21-020-CF') {
      setIsComboCF(true);  // DESABILITA combo (regra CF)
    } else {
      setIsComboCF(false); // Habilita combo
    }
  };









  return (
    <div className="rr-page">
      {/* =====================================================
          CABEÇALHO
          ===================================================== */}
      <section className="rr-top">
        <div className="rr-codes">
          <div className="rr-code-row">
            <AssignmentOutlinedIcon className="rr-code-icon" />
            <span className="rr-code-label">Código do Relatório de Reparo:</span>
            <span className="rr-code-value">{idRelatorioReparo || "—"}</span>
          </div>
        </div>

        <div className="rr-main-title">
          <FactCheckOutlinedIcon className="rr-main-title-icon" />
          <div>
            <h1>RELATÓRIO PÓS REPARO (APROVAÇÃO) – RR</h1>
            <p>PREENCHIDO PELO PRESTADOR DE SERVIÇO TERCEIRIZADO</p>
          </div>
        </div>
      </section>

      {/* =====================================================
          CARD PRINCIPAL
          ===================================================== */}
      <section className="rr-card">
        <div className="rr-card-title">
          <BuildOutlinedIcon />
          <span>DADOS DO RELATÓRIO</span>
        </div>

        <Box
          component="form"
          className="rr-form-grid"
          noValidate
          autoComplete="off"
        >
          {/* Linha 1 */}
          <TextField
            className="rr-mui-field"
            label="Doc. nº"
            variant="outlined"
            value={numero ?? ""}
            onChange={handleNumeroChange}
            error={!!errorNumero}
            helperText={errorNumero}
            fullWidth
          />

          <FormControl fullWidth className="rr-mui-field">
            <InputLabel id="status-rr-label">Status</InputLabel>
            <Select
              labelId="status-rr-label"
              id="status-rr"
              value={status ?? "LIBERADO"}
              label="Status"
              onChange={handleStatusChange}
            >
              <MenuItem value="LIBERADO">Liberado</MenuItem>
            </Select>
          </FormControl>

          <div className="rr-control">
            

            <div className="rr-icon-input">
              <EventOutlinedIcon />

              <DatePicker
                selected={dataInspecao}
                onChange={(d: Date | null) => setDataInspecao(d ?? null)}
                dateFormat="dd/MM/yyyy"
                locale={ptBR}
                className="custom-datepicker"
                calendarClassName="datepicker-calendar-dark"
                popperClassName="datepicker-popper-dark"
              />
            </div>
          </div>

          {/* Linha 2 */}
          <TextField
            className="rr-mui-field"
            label="Denominação"
            value={denominacao ?? ""}
            disabled
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: <TagOutlinedIcon className="rr-start-icon" />,
            }}
          />

          <TextField
            className="rr-mui-field"
            label="TAG"
            value={tag ?? ""}
            disabled
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: <TagOutlinedIcon className="rr-start-icon" />,
            }}
          />

          <TextField
            className="rr-mui-field"
            label="Área"
            value={area ?? ""}
            disabled
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: <PlaceOutlinedIcon className="rr-start-icon" />,
            }}
          />

          {/* Linha 3 */}
          <TextField
            className="rr-mui-field"
            label="Tipo de inspeção"
            variant="outlined"
            value={tipoInspecao ?? ""}
            onChange={(e) => setTipoInspecao(e.target.value ?? "")}
            fullWidth
          />

          <TextField
            className="rr-mui-field"
            label="Empresa"
            value={empresa ?? ""}
            disabled
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: <BusinessOutlinedIcon className="rr-start-icon" />,
            }}
          />

          <TextField
            className="rr-mui-field"
            label="Responsável pela inspeção"
            variant="outlined"
            value={responsavelInspecao ?? ""}
            onChange={(e) => setResponsavelInspecao(e.target.value ?? "")}
            fullWidth
            InputProps={{
              startAdornment: <PersonOutlineOutlinedIcon className="rr-start-icon" />,
            }}
          />

          {/* Linha 4 */}
          <FormControl fullWidth className="rr-mui-field rr-span-full">
            <InputLabel id="caldeira-forca-rr-label">Caldeira Força</InputLabel>

            <Select
              labelId="caldeira-forca-rr-label"
              id="caldeira-forca-rr"
              value={valueCF}
              label="Caldeira Força"
              disabled={isComboCF}
              onChange={(e) => {
                setValueCF(e.target.value as string);
                setNoTAG(e.target.value as string);
              }}
              startAdornment={<WaterDropOutlinedIcon className="rr-start-icon" />}
            >
              <MenuItem value="">
                <em>Selecione</em>
              </MenuItem>

              <MenuItem value="SH_Secundario_BT">SH Secundário BT</MenuItem>
              <MenuItem value="Fornalha">Fornalha</MenuItem>
              <MenuItem value="Leito_Fluidizado">Leito Fluidizado</MenuItem>
              <MenuItem value="SH_Secundario_AT">SH Secundário AT</MenuItem>
              <MenuItem value="SH_Primario_AT">SH Primário AT</MenuItem>
              <MenuItem value="SH_Primario_BT">SH Primário BT</MenuItem>
              <MenuItem value="Evaporador">Evaporador</MenuItem>
              <MenuItem value="Economizador">Economizador</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* ===================================================
            EDITORES
            =================================================== */}
        <div className="rr-editor-section">
          <div className="rr-editor-title">
            <span></span>
            DESCRIÇÃO DO REPARO
          </div>

          <div className="rr-jodit-dark">
            <JoditEditor
              ref={editorDesc}
              value={descricaoReparo ?? "."}
              config={joditConfig}
              onBlur={(newContent: string) => setDescricaoReparo(newContent ?? ".")}
              onChange={() => {}}
            />
          </div>
        </div>

        <div className="rr-editor-section">
          <div className="rr-editor-title">
            <span></span>
            ENSAIOS UTILIZADOS PARA APROVAÇÃO
          </div>

          <div className="rr-jodit-dark">
            <JoditEditor
              ref={editorEnsaios}
              value={ensaios ?? "."}
              config={joditConfig}
              onBlur={(newContent: string) => setEnsaios(newContent ?? ".")}
              onChange={() => {}}
            />
          </div>
        </div>

        {/* ===================================================
            BOTÕES
            =================================================== */}
        <div className="rr-actions">
          <Button
            name="btnSalvar"
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={saveRR}
            className="rr-btn-save"
          >
            Salvar
          </Button>

          <Button
            name="btnWord"
            variant="outlined"
            disabled
            startIcon={<ArticleIcon />}
            onClick={exportWord}
          >
            Exportar .DOCX
          </Button>

          <Button
            name="btnGerar"
            variant="outlined"
            disabled
            startIcon={<ArticleIcon />}
            onClick={baixarWord}
          >
            Baixar .DOCX
          </Button>
        </div>
      </section>

      {/* =====================================================
          UPLOAD
          ===================================================== */}
      <section className="rr-upload-card">
        <div className="rr-upload-title">INCLUIR RELATÓRIOS</div>

        <div className="rr-upload-grid">
          <label htmlFor="file-upload" className="rr-dropzone">
            <CloudUploadIcon />

            <div>
              <strong>
                Arraste e solte os arquivos aqui ou clique para selecionar
              </strong>

              <span>Tamanho máximo: 20MB por arquivo</span>
            </div>
          </label>

          <div className="rr-upload-controls">
            <Input
              id="file-upload"
              type="file"
              onChange={handleFileChange}
              className="rr-file-input"
            />

            <Button
              variant="outlined"
              onClick={() => handleRefreshFile()}
              disabled={loading || !idRelatorioReparo}
              startIcon={<CloudUploadIcon />}
            >
              {loading ? "Carregando..." : "Atualizar arquivos"}
            </Button>
          </div>

          <Button
            variant="contained"
            color="primary"
            onClick={handleUploadS3}
            disabled={!selectedFile || !idRelatorioReparo}
            startIcon={<CloudUploadIcon />}
            className="rr-send-file"
          >
            Enviar Arquivo
          </Button>
        </div>

        {!!errorFiles && (
          <div className="rr-files-error">
            {errorFiles}
          </div>
        )}

        {files.length > 0 && (
          <div className="rr-files-list">
            {files.map((file, index) => {
              const fileName = file?.split("/")?.pop() ?? "arquivo";

              return (
                <a
                  key={index}
                  href={file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-file-link"
                >
                  {fileName}
                </a>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}