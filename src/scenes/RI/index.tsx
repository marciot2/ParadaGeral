import '../../css/RI.css';
import { Box, TextField, InputLabel, Select, MenuItem, FormControl, SelectChangeEvent, Input, Menu, FormLabel, RadioGroup, FormControlLabel, Radio, Typography, Snackbar, Alert, Link } from '@mui/material';
import * as React from 'react';
import '../../css/styles.css';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { BACKEND } from "../../config";
import { FRONTEND } from "../../config";

import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SaveIcon from '@mui/icons-material/Save';
import BaixarIcon from '@mui/icons-material/IosShare';
import WordIcon from '@mui/icons-material/TextSnippet';

import { useParams } from 'react-router-dom';

import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import TagOutlinedIcon from '@mui/icons-material/TagOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';


//import App from './fileupload';

import Button from '@mui/material/Button';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import JoditEditor from 'jodit-react';
import { UploadFile } from '@mui/icons-material';
import { ptBR } from "date-fns/locale";

interface RI {
  equipamento: string;
  tag: string;
  eempresa: string;
  denominacao: string;



};



export default function RelatorioInspecao() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };


  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);



  const [idDadosExcel, setIdDadosExcel] = React.useState<number | undefined>(undefined);

  const [idRI, setIdRI] = useState<string>('');
  const [links, setLinks] = useState<string[]>([]);
  const [isComboDG, setIsComboDG] = useState(true);
  const [isComboCF, setIsComboCF] = useState(false);
  const [isComboCR, setIsComboCR] = useState(true);
  const [isComboFC, setIsComboFC] = useState(true);

  const [valueDG, setValueDG] = useState<string>();
  const [valueCR, setValueCR] = useState<string>();



  const [valueCF, setValueCF] = useState<string>();
  const [valueFC, setValueFC] = useState<string>();

  const [isDisabled, setIsDisabled] = useState(true);

  const [idRelatorioInspecao, setidRelatorioInspecao] = React.useState<string>();
  const [age, setAge] = React.useState('');
  const [data, setData] = useState<RI>();
  const [equipamento, setEquipamento] = useState<string | undefined>(data?.equipamento || '');
  const [denominacao, setDenominacao] = useState<string | undefined>(data?.denominacao || '');
  const [tag, setTag] = useState(data?.tag);
  const [status, setStatus] = useState('');
  const [statusRI, setStatusRI] = useState('');
  const [numero, setNumero] = useState('');
  const [date, setDate] = useState<Date | null>(new Date());
  const [problemasObservados, setproblemasObservados] = useState('.');
  const [recomendacoesReparo, setrecomendacoesReparo] = useState('.');
  const [localProblema, setlocalProblema] = useState('');
  const [evento, setEvento] = useState('PG 2024');
  const [noTAG, setNoTAG] = useState('');
  const [responsavelInspecao, setresponsavelInspecao] = useState(data?.eempresa);
  const [responsavelManutencao, setresponsavelManutencao] = useState('');
  const [dadosExcel, setdadosExcel] = useState<string>('');
  const { id } = useParams();
  const { idRIs } = useParams();
  const [error, setError] = useState<string>();
  const [tipoRelatorio, setTipoRelatorio] = useState('RI');



  const [arrayCR, setArrayCR] = useState([
    { label: '          ', value: '        ' },
    { label: 'Penthouse', value: 'Penthouse' },
    { label: 'Balão', value: 'Balao' },
    { label: 'SH Secundário', value: 'SH_Secundario' },
    { label: 'SH Terciário', value: 'SH_Terciario' },
    { label: 'SH Quartenário', value: 'SH_Quartenario' },
    { label: 'SH Primário I', value: 'SH_Primario_I' },
    { label: 'SH Primário II', value: 'SH_Primario_II' },
    { label: 'Screen', value: 'Screen' },
    { label: "Parede D'água", value: 'Parede_Dagua' },
    { label: "Piso", value: 'Piso' },
    { label: 'Válvula de Segurança', value: 'Valvula_de_Seguranca' },
    { label: 'Teto', value: 'Teto' },
    { label: 'Economizador I', value: 'Economizador_I' },
    { label: 'Economizador II', value: 'Economizador_II' },
    { label: 'Bank', value: 'Bank' },
    { label: 'Grid', value: 'Grid' },
    { label: 'Sopradores de Fuligem', value: 'Sopradores_de_Fuligem' },
    { label: 'Nariz', value: 'Nariz' },
    { label: 'Câmara Fria', value: 'Camara_Fria' },
    { label: 'Queimadores', value: 'Queimadores' },
    { label: 'Entradas de Ar Terciário', value: 'Entradas_de_Ar_Terciario' },
    { label: 'Entradas de Ar Secundário', value: 'Entradas_de_Ar_Secundario' },
    { label: 'Dutos e Ventiladores', value: 'Dutos_e_Ventiladores' },
    { label: 'Câmera de TV', value: 'Camera_de_TV' },
    { label: 'Bocas de visita', value: 'Bocas_de_visita' },
    { label: 'Entradas de Ar Primário', value: 'Entradas_de_Ar_Primario' },
    { label: 'Bicas de Smelt', value: 'Bicas_de_Smelt' },
    { label: 'Porão', value: 'Porao' }
  ]

  );

  const [arrayDG, setArrayDG] = useState([
    { label: ' ', value: ' ' },
    { label: 'Rosca do Separador de Topo', value: 'Rosca_Separador_Topo' },
    { label: 'Tubo Central', value: 'Tubo_Central' },
    { label: 'Costado do Digestor', value: 'Costado_do_Digestor' },
    { label: 'Fundo do Digestor', value: 'Fundo_do_Digestor' },
    { label: 'Separador de Topo', value: 'Separador_de_Topo' },
    { label: 'Peneiras CD1', value: 'Peneiras_CD1' },
    { label: 'Peneiras CD2', value: 'Peneiras_CD2' },
    { label: 'Peneiras CD3', value: 'Peneiras_CD3' }
  ]);

  const [arrayFC, setArrayFC] = useState([
    { label: '       ', value: '          ' },
    { label: 'Base 1', value: 'Base_1' },
    { label: 'Base 2', value: 'Base_2' },
    { label: 'Base 3', value: 'Base_3' },
    { label: 'Base 4', value: 'Base_4' },
    { label: 'Base 5', value: 'Base_5' }
  ]);


  const [arrayStatus, setArrayStatus] = useState([

    { label: 'Liberado', value: 'LIBERADO' }, { label: 'Em andamento', value: 'EM_ANDAMENTO' },
  ]);
  const [arrayCF, setArrayCF] = useState([
    { label: ' ', value: '   ' },


    { label: 'SH Secundário BT', value: 'SH_Secundario_BT' },
    { label: 'Fornalha', value: 'Fornalha' },
    { label: 'Leito Fluidizado', value: 'Leito_Fluidizado' },
    { label: 'SH Secundário AT', value: 'SH_Secundario_AT' },
    { label: 'SH Primário AT', value: 'SH_Primario_AT' },
    { label: 'SH Primário BT', value: 'SH_Primario_BT' },
    { label: 'Evaporador', value: 'Evaporador' },
    { label: 'Economizador', value: 'Economizador' }


  ]);



  const Voltar = () => {

    window.open(FRONTEND + "/prestador/janelaprincipal");



  };


  const handleUploadS3 = async () => {
    if (selectedFile) {
      const formData = new FormData();


      formData.append('id', idRelatorioInspecao + "");

      formData.append('idRelatorioInspecao', idRelatorioInspecao + "");

      formData.append('files', selectedFile);

      formData.append('tipo', 'RI');
      formData.append('tag', tag + "");
      formData.append('noTAG', noTAG);
      formData.append('tipoRelatorio', "RI");

      try {
        // Substitua com a URL do seu endpoint de upload
        const uploadUrl = `${BACKEND}/RI/S3/salvar`;

        const response = await axios.post(uploadUrl, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        console.log('Arquivo enviado com sucesso:', response.data);
        // Adicione aqui mais lógica após o upload ser bem sucedido

        if (response.status === 200) {
          console.log('OPA', response.status);
          handleRefreshFile();

        }





      } catch (error) {
        console.error('Erro no upload do arquivo:', error);
        // Adicione aqui sua lógica de tratamento de erro
      }
    }
  };



  const saveRI = () => {
    let noTAGValue = noTAG;
    setIdDadosExcel(Number(id));
    console.log(statusRI);




if (tag?.includes("CR")) {


      if (statusRI.trim() === '') {
        alert('Selecione um Status!!!');
      } if (numero.trim() === '') {
        alert('Número documento inválido!!!');
      } if (noTAG.trim() === '') {

        alert('Selecione uma opção na lista Caldeira de Recuperação!!!');

      } if (responsavelManutencao.trim() === '') {
        alert('Informe o responsável pela manutenção!!!');
      } if (localProblema.trim() === '') {
        alert('Informe o local do problema!!!');
      } if (problemasObservados.trim() === '.') {
        alert('Informe o Problemas Observados!!!');
      } if (recomendacoesReparo.trim() === '.') {
        alert('Informe as recomendações de reparo!!!');
      } if (idDadosExcel == 0) {
        alert('Código não encontrado!!!');
      }

    }

/*

    if (tag?.includes("CF")) {


      if (statusRI.trim() === '') {
        alert('Selecione um Status!!!');
      } if (numero.trim() === '') {
        alert('Número documento inválido!!!');
      } if (noTAG.trim() === '') {

        alert('Selecione uma opção na lista Caldeira de Recuperação!!!');

      } if (responsavelManutencao.trim() === '') {
        alert('Informe o responsável pela manutenção!!!');
      } if (localProblema.trim() === '') {
        alert('Informe o local do problema!!!');
      } if (problemasObservados.trim() === '.') {
        alert('Informe o Problemas Observados!!!');
      } if (recomendacoesReparo.trim() === '.') {
        alert('Informe as recomendações de reparo!!!');
      } if (idDadosExcel == 0) {
        alert('Código não encontrado!!!');
      }

    } else {
      console.log('CHEGOU AKI1');

      if (statusRI.trim() === '') {
        alert('Selecione um Status!!!');
      } if (numero.trim() === '') {
        alert('Número documento inválido!!!');
      } if (noTAGValue.trim() === '') {

        noTAGValue = 'NAO_SE_APLICA';

      } if (responsavelManutencao.trim() === '') {
        alert('Informe o responsável pela manutenção!!!');
      } if (localProblema.trim() === '') {
        alert('Informe o local do problema!!!');
      } if (problemasObservados.trim() === '.') {
        alert('Informe o Problemas Observados!!!');
      } if (recomendacoesReparo.trim() === '.') {
        alert('Informe as recomendações de reparo!!!');
      } if (idDadosExcel == 0) {
        alert('Código não encontrado!!!');
      }


    }
      */
    console.log(statusRI);

    setStatus(statusRI);



    try {
      const formData = {
        idRelatorioInspecao,
        id,
        status,
        equipamento,
        tag,
        date,
        numero,
        problemasObservados,
        recomendacoesReparo,
        localProblema,
        evento,
        responsavelManutencao,
        tipoRelatorio,
        responsavelInspecao,
        statusRI,
        denominacao,
        idDadosExcel,
        noTAG

      };
      console.info(numero);
      console.log('CHEGOU AKI2');
      console.log(JSON.stringify(formData, null, 2));
      axios.post(`${BACKEND}/RI/save`, formData)


        .then((response) => {
          console.log(response);

          if (response.status === 200) {
            console.log('CHEGOU AKI3');

            setidRelatorioInspecao(response.data);
            { alert("Relatório de Inspeção Salvo com sucesso!!!") };
            setIsDisabled(false);

          }

        }, (error) => {
          console.log(error + 'ERRORRRRR');
        });



      // Trate a resposta do servidor conforme necessário
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
    }




  };



  /** EXPORTA DADOS PARA WORD */
  const ExportWord = () => {





    try {
      const formData = {
        idDadosExcel,
        noTAG,
        id,
        status,
        equipamento,
        tag,
        date,
        numero,
        problemasObservados,
        recomendacoesReparo,
        localProblema,
        evento,
        responsavelManutencao,
        responsavelInspecao
      };
      console.info(BACKEND);

      axios.post(`${BACKEND}/RI/enviar`, formData)


        .then((response) => {
          console.log(response);

          if (response.status === 200) {


            { alert("Documento criado com sucesso!!!") };

          }


        }, (error) => {
          console.log(error);
        });





      // Trate a resposta do servidor conforme necessário
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
    }






  };




  const baixartWord = () => {
    axios({
      method: 'get',
      url: BACKEND + '/download1',
      responseType: 'arraybuffer',
      timeout: 5000 // Define o tipo de resposta como arraybuffer
    })
      .then(response => {
        if (response.status === 200) {
          const url = URL.createObjectURL(new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', 'arquivo.docx'); // Define o nome do arquivo e a extensão corretamente
          document.body.appendChild(link);
          link.click();
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  const handleChangeStatus = (event: SelectChangeEvent) => {
    setStatusRI(event.target.value as string);





  };

  const handleResponsavelManutencaoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value.trim() === '') {
      setError('Responsável não pode ser em branco ou nulo');
    } else {
      setError('');
      setresponsavelManutencao(value);
    }



  }

  const handleLocalProblemaChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const value = e.target.value;

    if (value.trim() === '') {
      setError('Local do problema não pode ser em branco ou nulo');
    } else {
      setError('');
      setNumero(value);
    }

  }


  const handleProblemaObservadoChange = (e: React.ChangeEvent<HTMLInputElement>) => {


    const value = e.target.value;

    if (value.trim() === '') {
      setError('Problemas observados não pode ser em branco ou nulo');
    } else {
      setError('');
      setNumero(value);
    }

  }


  const handleRecomendacaoReparoChange = (e: React.ChangeEvent<HTMLInputElement>) => {

  }



  const handleNumeroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value.trim() === '') {
      setError('Número não pode ser em branco ou nulo');
    } else if (!/^\d+$/.test(value)) {
      setError('Número deve conter apenas dígitos');
    } else {
      setError('');
      setNumero(value);
    }

  };





  const handleChangeCR = (event: SelectChangeEvent) => {


    console.log(event.target.value);
    setNoTAG(event.target.value as string);





  };

  const handleChangeDG = (event: SelectChangeEvent) => {


    setNoTAG(event.target.value as string);



  };

  const handleChangeFC = (event: SelectChangeEvent) => {



    setNoTAG(event.target.value as string);



  };


  const handleChangeCF = (event: SelectChangeEvent) => {


    setNoTAG(event.target.value as string);

  };

  useEffect(() => {





    if (id) {
      axios.get(BACKEND + `/dadosExcel/dadosPorID/${id}`)
        .then(response => {
          setData(response.data);
          setTag(response.data.tag);
          setEquipamento(response.data.equipamento);
          setDenominacao(response.data.denominacao);
          setresponsavelInspecao(response.data.eempresa);
          setIdDadosExcel(Number(id));
          checkTagFor(response.data.tag);


        })
        .catch(error => {
          console.log('Erro ao buscar empresas', error);
        });

    }
  },
    [id]);





  const checkTagFor = (tag: any) => {
    if (tag.includes('CR')) {
      setIsComboFC(true);
      setIsComboDG(true);
      setIsComboCF(true);
      setIsComboCR(false);

    }
    if (tag.includes('DG')) {
      setIsComboFC(true);
      setIsComboDG(false);
      setIsComboCF(true);
      setIsComboCR(true);

    }

    if (tag.includes('FC')) {
      setIsComboFC(false);
      setIsComboDG(true);
      setIsComboCF(true);
      setIsComboCR(true);

    }/*
      if (tag.includes('CF')) {
        setIsComboFC(true);
        setIsComboDG(true);
        setIsComboCF(false);
        setIsComboCR(true);
        
      }*/
      //*PEGAR TAG
    if (tag === "3402-21-110-CR") {
      setIsComboCR(false); // desabilita o Select
    } else {
      setIsComboCR(true); // habilita o Select
    }
/*
 *tag da caldeira
    if (tag === "3403-21-020-CF") {
      setIsComboCF(false); // desabilita o Select
    } else {
      setIsComboCF(true); // habilita o Select
    }
*/


  };


  const handleRefreshFile = async () => {
    setLoading(true);

    try {
      const response = await axios.get<string[]>(BACKEND + `/RI/buscafile/${idRelatorioInspecao}`);
      setFiles(response.data);
    } catch (err) {

    } finally {
      setLoading(false);
    }
  };


  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIdRI(event.target.value);
  };





  const editor1 = useRef(null);
  const editor2 = useRef(null);



  const config =
  {
    readonly: false,
    editor: ''
  }










  return (
    <div className="ri-page">
      <ToastContainer />

      {/* =====================================================
          CABEÇALHO
          ===================================================== */}
      <section className="ri-top">
        <div className="ri-codes">
          <div className="ri-code-row">
            <AssignmentOutlinedIcon className="ri-code-icon" />
            <span className="ri-code-label">Código interno do Equipamento:</span>
            <span className="ri-code-value">{id || "—"}</span>
          </div>

          <div className="ri-code-row">
            <AssignmentOutlinedIcon className="ri-code-icon" />
            <span className="ri-code-label">Código do Relatório de Inspeção:</span>
            <span className="ri-code-value">{idRelatorioInspecao || "—"}</span>
          </div>
        </div>

        <div className="ri-main-title">
          <AssignmentOutlinedIcon className="ri-main-title-icon" />
          <h1>RELATÓRIO DE INSPEÇÃO – RI</h1>
        </div>
      </section>

      {/* =====================================================
          CARD PRINCIPAL
          ===================================================== */}
      <section className="ri-card">
        <div className="ri-card-title">
          <AssignmentOutlinedIcon />
          <span>DADOS DO RELATÓRIO</span>
        </div>

        <Box
          component="form"
          className="ri-form-grid"
          noValidate
          autoComplete="off"
        >
          {/* Linha 1 */}
          <div className="ri-control">
            

            <div className="ri-icon-input">
              <EventOutlinedIcon />
              <DatePicker
                selected={date}
                onChange={(date) => setDate(date)}
                dateFormat="dd/MM/yyyy"
                locale={ptBR}
                className="custom-datepicker"
                calendarClassName="datepicker-calendar-dark"
                popperClassName="datepicker-popper-dark"
              />
            </div>
          </div>

          <TextField
            className="ri-mui-field"
            label="Doc. nº"
            variant="outlined"
            value={numero}
            onChange={handleNumeroChange}
            error={!!error}
            helperText={error}
            fullWidth
          />

          <FormControl fullWidth className="ri-mui-field">
            <InputLabel id="status-ri-label">Status</InputLabel>
            <Select
              labelId="status-ri-label"
              id="status-ri"
              value={statusRI}
              label="Status"
              onChange={handleChangeStatus}
            >
              {arrayStatus.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Linha 2 */}
          <TextField
            className="ri-mui-field"
            label="Cliente"
            value="Eldorado Brasil"
            disabled
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: <BusinessOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <TextField
            className="ri-mui-field"
            label="Local"
            value="Três Lagoas-MS"
            disabled
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: <PlaceOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <TextField
            className="ri-mui-field"
            label="Evento"
            value="PG 2027"
            disabled
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: <EventOutlinedIcon className="ri-start-icon" />,
            }}
          />

          {/* Linha 3 */}
          <TextField
            className="ri-mui-field"
            label="Equipamento"
            value={equipamento || ""}
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            onChange={(e) => setEquipamento(e.target.value)}
            onFocus={(e) => setEquipamento(e.target.value)}
            InputProps={{
              startAdornment: <BuildOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <TextField
            className="ri-mui-field"
            label="Denominação"
            value={denominacao || ""}
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            onChange={(e) => setDenominacao(e.target.value)}
            onFocus={(e) => setDenominacao(e.target.value)}
            InputProps={{
              startAdornment: <TagOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <TextField
            className="ri-mui-field"
            label="TAG"
            value={tag || ""}
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            onChange={(e) => setTag(e.target.value)}
            onFocus={(e) => setTag(e.target.value)}
            InputProps={{
              startAdornment: <TagOutlinedIcon className="ri-start-icon" />,
            }}
          />

          {/* Linha 4 */}
          <TextField
            className="ri-mui-field ri-span-3-2"
            label="Responsável pela Inspeção"
            value={responsavelInspecao || ""}
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            onChange={(e) => setresponsavelInspecao(e.target.value)}
            onFocus={(e) => setresponsavelInspecao(e.target.value)}
            InputProps={{
              startAdornment: <PersonOutlineOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <TextField
            className="ri-mui-field ri-span-3-1"
            label="Responsável pela manutenção"
            value={responsavelManutencao}
            variant="outlined"
            fullWidth
            onChange={(e) => setresponsavelManutencao(e.target.value)}
            InputProps={{
              startAdornment: <PersonOutlineOutlinedIcon className="ri-start-icon" />,
            }}
          />

          {/* Linha 5 */}
          <TextField
            className="ri-mui-field ri-span-3-2"
            label="Local do problema"
            value={localProblema}
            variant="outlined"
            fullWidth
            onChange={(e) => setlocalProblema(e.target.value)}
            InputProps={{
              startAdornment: <PlaceOutlinedIcon className="ri-start-icon" />,
            }}
          />

          <FormControl fullWidth className="ri-mui-field ri-span-3-1">
            <InputLabel id="caldeira-recuperacao-label">
              Caldeira Recuperação
            </InputLabel>

            <Select
              labelId="caldeira-recuperacao-label"
              id="caldeira-recuperacao"
              value={valueCR || ""}
              label="Caldeira Recuperação"
              disabled={isComboCR}
              onChange={handleChangeCR}
              startAdornment={<WaterDropOutlinedIcon className="ri-start-icon" />}
            >
              {arrayCR.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* ===================================================
            EDITORES
            =================================================== */}
        <div className="ri-editor-section">
          <div className="ri-editor-title">
            <span></span>
            PROBLEMAS OBSERVADOS
          </div>

          <div className="ri-jodit-dark">
            <JoditEditor
              ref={editor1}
              value={problemasObservados}
              config={config}
              onBlur={(newContent: string) => setproblemasObservados(newContent)}
              onChange={(newContent: string) => { }}
            />
          </div>
        </div>

        <div className="ri-editor-section">
          <div className="ri-editor-title">
            <span></span>
            RECOMENDAÇÕES DE REPAROS
          </div>

          <div className="ri-jodit-dark">
            <JoditEditor
              ref={editor2}
              value={recomendacoesReparo}
              config={config}
              onBlur={(newContent: string) => setrecomendacoesReparo(newContent)}
              onChange={(newContent: string) => { }}
            />
          </div>
        </div>

        {/* ===================================================
            BOTÕES
            =================================================== */}
        <div className="ri-actions">
          <Button
            name="btnSalvar"
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={saveRI}
            className="ri-btn-save"
          >
            Salvar
          </Button>

          <Button
            name="btnWord"
            variant="outlined"
            disabled
            startIcon={<WordIcon />}
            onClick={ExportWord}
          >
            Exportar .DOCX
          </Button>

          <Button
            name="btnGerar"
            variant="outlined"
            disabled
            startIcon={<BaixarIcon />}
            onClick={baixartWord}
          >
            Baixar .DOCX
          </Button>

          <Button
            name="btnVoltar"
            variant="outlined"
            disabled={isDisabled}
            startIcon={<OpenInNewIcon />}
            onClick={Voltar}
          >
            Voltar
          </Button>
        </div>
      </section>

      {/* =====================================================
          UPLOAD
          ===================================================== */}
      <section className="ri-upload-card">
        <div className="ri-upload-title">INCLUIR DOCUMENTOS</div>

        <div className="ri-upload-grid">
          <label htmlFor="file-upload" className="ri-dropzone">
            <CloudUploadIcon />
            <div>
              <strong>Arraste e solte os arquivos aqui ou clique para selecionar</strong>
              <span>Tamanho máximo: 20MB por arquivo</span>
            </div>
          </label>

          <div className="ri-upload-controls">
            <Input
              id="file-upload"
              type="file"
              onChange={handleFileChange}
              className="ri-file-input"
            />

            <Button
              variant="outlined"
              onClick={handleRefreshFile}
              disabled={loading}
              startIcon={<CloudUploadIcon />}
            >
              {loading ? "Carregando..." : "Carregar arquivos"}
            </Button>
          </div>

          <Button
            variant="contained"
            color="primary"
            onClick={handleUploadS3}
            disabled={!selectedFile}
            startIcon={<CloudUploadIcon />}
            className="ri-send-file"
          >
            Enviar Arquivo
          </Button>
        </div>

        {files.length > 0 && (
          <div className="ri-files-list">
            {files.map((file, index) => {
              const fileName = file.split("/").pop();

              return (
                <a
                  key={index}
                  href={file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ri-file-link"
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