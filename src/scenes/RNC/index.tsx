 import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import '../../css/RNC.css';
import { Box, TextField, InputLabel, Select, MenuItem, FormControl, SelectChangeEvent, Input } from '@mui/material';
import * as React from 'react';
import '../../css/styles.css';
 
import AddCircleIcon from '@mui/icons-material/AddCircle';
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';
import LoupeIcon from '@mui/icons-material/Loupe';
import GridOnIcon from '@mui/icons-material/GridOn';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ArticleIcon from '@mui/icons-material/Article';
import SaveIcon from '@mui/icons-material/Save';
import { useParams } from 'react-router-dom';

import BuildIcon from '@mui/icons-material/Build';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import TagOutlinedIcon from '@mui/icons-material/TagOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

 

import 'react-datepicker/dist/react-datepicker.css';
import { ptBR } from "date-fns/locale";


import Button from '@mui/material/Button';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import JoditEditor from 'jodit-react';
 
import { BACKEND } from "../../config";
import { FRONTEND } from '../../config';
import DatePicker from 'react-datepicker';


interface Rnc {
  equipamento: string;
  tag: string;
  eempresa: string;
  denominacao: string;
  noTAG: string;


};



export default function RelatorioNaoConformidade() {


  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string>();
  const [noTAG, setNoTAG] = useState('');


  const { idRelatorioInspecao } = useParams();

  const [tipoRelatorio, setTipoRelatorio] = useState('RNC');
  const [isDisabled, setIsDisabled] = useState(true);

  const [age, setAge] = React.useState('');
  const [data, setData] = useState<Rnc>();
  const [denominacao, setDenominacao] = useState(data?.denominacao);
  const [tag, setTag] = useState(data?.tag);





  const [status, setStatus] = useState('');
  const [numero, setNumero] = useState('');

//  const [valueCF, setValueCF] = useState<string>();

  const [tipoInspecao, settipoInspecao] = useState('');
  const [area, setArea] = useState('');
  const [dataInspecao, setdataInspecao] = useState<Date | null>(new Date());
  const [valueCR, setValueCR] = useState<string>('');

  const [isComboDG, setIsComboDG] = useState(false);
  //const [isComboCF, setIsComboCF] = useState(false);
  const [isComboCR, setIsComboCR] = useState(true);
  const [isComboFC, setIsComboFC] = useState(false);
  const [equipamento, setEquipamento] = useState(data?.equipamento);


  const [idRelatorioNaoConformidade, setidRelatorioNaoConformidade] = React.useState('');
  const [recomendacaoReparo, setrecomendacaoReparo] = useState('.');
  const [localProblema, setlocalProblema] = useState('');

  const [condicaoEncontrada, setCondicaoEncontrada] = useState('.');
  const [responsavelInspecao, setresponsavelInspecao] = useState('');
  const [empresa, setEmpresa] = useState('MKS');
  const [dadosExcel, setdadosExcel] = useState<string>('');
  const { id } = useParams();


  const [relatorioInspecaoID, setidRelatorioInspecaoID] = useState(Number(idRelatorioInspecao));
  const [selectedFile, setSelectedFile] = useState<File | null>(null);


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




  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };




  const handleChangeCR = (event: SelectChangeEvent) => {


    console.log(event.target.value);
    setNoTAG(event.target.value as string);
 
  setValueCR(event.target.value as string);




  };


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


  const saveRNC = () => {

    let noTAGValue = noTAG;

    console.log(noTAGValue);

    if (tag?.includes("CR")) {

      if (noTAG.trim() === '') {

        alert('Selecione uma opção na lista Caldeira de Recuperação!!!');

      }


      if (status.trim() === '') {
        alert('Selecione um Status!!!');
      } if (numero.trim() === '') {
        alert('Número documento inválido!!!');
      } if (tipoInspecao.trim() === '') {
        alert('Informe o tipo de inspeção!!!');
      } if (responsavelInspecao.trim() === '') {
        alert('Informe o responsável pela inspeção!!!');
      } if (condicaoEncontrada.trim() === '.') {
        alert('Informe a condição encontrada!!!');
      } if (recomendacaoReparo.trim() === '.') {
        alert('Informe as recomendações de reparo!!!');
      }
    } else {


      if (noTAGValue.trim() === '') {

        noTAGValue = 'NAO_SE_APLICA';

      }



      if (status.trim() === '') {
        alert('Selecione um Status!!!');
      } if (numero.trim() === '') {
        alert('Número documento inválido!!!');
      } if (tipoInspecao.trim() === '') {
        alert('Informe o tipo de inspeção!!!');
      } if (responsavelInspecao.trim() === '') {
        alert('Informe o responsável pela inspeção!!!');
      } if (condicaoEncontrada.trim() === '.') {
        alert('Informe a condição encontrada!!!');
      } if (recomendacaoReparo.trim() === '.') {
        alert('Informe as recomendações de reparo!!!');
      }

    }
    setStatus(status);
    try {
      const formData = {
        relatorioInspecaoID,
        id,
        status,
        equipamento,
        tag,
        noTAG,
        numero,
        area,
        tipoInspecao,
        dataInspecao,
        condicaoEncontrada,
        recomendacaoReparo,
        idRelatorioNaoConformidade,
        denominacao,
        empresa,
        noTAGValue,
        tipoRelatorio,
        responsavelInspecao,


      };
      console.info(numero);
console.log(JSON.stringify(formData, null, 2));
      axios.post(BACKEND + '/RNC/save', formData)


        .then((response) => {
          console.log(response);

          if (response.status === 200) {

            setidRelatorioNaoConformidade(response.data);
            { alert("Relatório de Não conformidade Salvo com sucesso!!!" + idRelatorioNaoConformidade) };
            setIsDisabled(false);

          }

        }, (error) => {
          console.log(error);
        });



      // Trate a resposta do servidor conforme necessário
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
    }


  

};


const RR = () => {


  if (id != "") {




    window.open(`${FRONTEND}/prestador/RR/` + idRelatorioNaoConformidade);

  } else {

    alert("Selecione um registro na tabela acima para prosseguir" + id);

  }


};


/** EXPORTA DADOS PARA WORD */
const ExportWord = () => {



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
      
      numero,
      condicaoEncontrada,
      recomendacaoReparo,
      localProblema,

      responsavelInspecao
    };
    console.info(numero);

    axios.post(BACKEND + '/RNC/enviar', formData)


      .then((response) => {
        console.log(response);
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
    url: BACKEND + '/downloadRNC',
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

const handleChange = (event: SelectChangeEvent) => {
  setStatus(event.target.value as string);
  setAge(event.target.value as string);




};



useEffect(() => {


  if (id) {
    axios.get(BACKEND + `/RNC/dados/${id}`)
      .then(response => {
        setData(response.data);

        setTag(response.data.tag);
        setEmpresa('MKS');
        setDenominacao(response.data.equipamento);
        setArea(response.data.equipamento);
        checkTagFor(response.data.tag);

        console.log('OK');

      })
      .catch(error => {
        console.log('Erro ao buscar empresas', error);
      });

  }
},
  [id]);




const checkTagFor = (tag: any) => {



  /*
  if (tag.includes('CF')) {
    setIsComboFC(true);
    setIsComboDG(true);
    setIsComboCF(false);
    setIsComboCR(true);
    
  }
  if (tag === "3403-21-020-CF") {
    setIsComboCF(false); // desabilita o Select
  } else {
    setIsComboCF(true); // habilita o Select
  }
*/
    if (tag === "3402-21-110-CR") {

      
      setIsComboCR(true);
        // desabilita o Select
    } else {
      setIsComboCR(false); // habilita o Select
    }



};

const editor1 = useRef(null);
const editor2 = useRef(null);



const config =
{
  readonly: false,
  editor: ''
}



const handleRefreshFile = async () => {
  setLoading(true);

  try {

    const response = await axios.get<string[]>(BACKEND + `/RNC/buscafile/${idRelatorioNaoConformidade}`);
    setFiles(response.data);
  } catch (err) {
    setError('Erro ao buscar os arquivos');
  } finally {
    setLoading(false);
  }
};



const handleUploadS3 = async () => {
  if (selectedFile) {
    const formData = new FormData();
    formData.append('files', selectedFile);
    formData.append('id', idRelatorioNaoConformidade);
    formData.append('tipo', 'RNC');

    formData.append('tag', tag || '');
    formData.append('noTAG', noTAG || '');



    try {
      // Substitua com a URL do seu endpoint de upload
      const uploadUrl = BACKEND + '/RNC/S3/salvar';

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


const handleChangeCF = (event: SelectChangeEvent) => {


  setNoTAG(event.target.value as string);

};

/*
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
*/


return (
  <div className="rnc-page">
    {/* =====================================================
        CABEÇALHO
        ===================================================== */}
    <section className="rnc-top">
      <div className="rnc-codes">
        <div className="rnc-code-row">
          <AssignmentOutlinedIcon className="rnc-code-icon" />
          <span className="rnc-code-label">Código do Equipamento:</span>
          <span className="rnc-code-value">{id || "—"}</span>
        </div>

        <div className="rnc-code-row">
          <AssignmentOutlinedIcon className="rnc-code-icon" />
          <span className="rnc-code-label">Código do Relatório de Não Conformidade:</span>
          <span className="rnc-code-value">{idRelatorioNaoConformidade || "—"}</span>
        </div>
      </div>

      <div className="rnc-main-title">
        <WarningAmberOutlinedIcon className="rnc-main-title-icon" />
        <h1>RELATÓRIO DE NÃO CONFORMIDADE – RNC</h1>
      </div>
    </section>

    {/* =====================================================
        CARD PRINCIPAL
        ===================================================== */}
    <section className="rnc-card">
      <div className="rnc-card-title">
        <WarningAmberOutlinedIcon />
        <span>DADOS DO RELATÓRIO</span>
      </div>

      <Box
        component="form"
        className="rnc-form-grid"
        noValidate
        autoComplete="off"
      >
        {/* Linha 1 */}
        <TextField
          className="rnc-mui-field"
          label="Doc. nº"
          variant="outlined"
          value={numero}
          onChange={handleNumeroChange}
          error={!!error}
          helperText={error}
          fullWidth
        />

        <FormControl fullWidth className="rnc-mui-field">
          <InputLabel id="status-rnc-label">Status</InputLabel>
          <Select
            labelId="status-rnc-label"
            id="status-rnc"
            value={age}
            label="Status"
            onChange={handleChange}
          >
            <MenuItem value={'NÃO_CONFORMIDADE'}>
              Não Conformidade
            </MenuItem>
          </Select>
        </FormControl>

        <div className="rnc-control">
          
          <div className="rnc-icon-input">
            <EventOutlinedIcon />
            <DatePicker
              selected={dataInspecao}
              onChange={(date) => setdataInspecao(date)}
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
          className="rnc-mui-field"
          label="Cliente"
          value="Eldorado Brasil"
          disabled
          variant="outlined"
          fullWidth
          InputProps={{
            startAdornment: <BusinessOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        <TextField
          className="rnc-mui-field"
          label="Local"
          value="Três Lagoas-MS"
          disabled
          variant="outlined"
          fullWidth
          InputProps={{
            startAdornment: <PlaceOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        <TextField
          className="rnc-mui-field"
          label="Empresa"
          value={empresa}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setEmpresa(e.target.value)}
          onFocus={(e) => setEmpresa(e.target.value)}
          InputProps={{
            startAdornment: <BusinessOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        {/* Linha 3 */}
        <TextField
          className="rnc-mui-field"
          label="Área"
          value={area || ""}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setArea(e.target.value)}
          InputProps={{
            startAdornment: <PlaceOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        <TextField
          className="rnc-mui-field"
          label="Denominação"
          value={denominacao || ""}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setDenominacao(e.target.value)}
          InputProps={{
            startAdornment: <TagOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        <TextField
          className="rnc-mui-field"
          label="TAG"
          value={tag || ""}
          variant="outlined"
          fullWidth
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setTag(e.target.value)}
          onFocus={(e) => setTag(e.target.value)}
          InputProps={{
            startAdornment: <TagOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        {/* Linha 4 */}
        <TextField
          className="rnc-mui-field rnc-span-3-2"
          label="Tipo de inspeção"
          value={tipoInspecao}
          variant="outlined"
          fullWidth
          onChange={(e) => settipoInspecao(e.target.value)}
          InputProps={{
            startAdornment: <SearchOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        <TextField
          className="rnc-mui-field rnc-span-3-1"
          label="Responsável pela inspeção"
          value={responsavelInspecao}
          variant="outlined"
          fullWidth
          onChange={(e) => setresponsavelInspecao(e.target.value)}
          InputProps={{
            startAdornment: <PersonOutlineOutlinedIcon className="rnc-start-icon" />,
          }}
        />

        {/* Linha 5 */}
        <FormControl fullWidth className="rnc-mui-field rnc-span-full">
          <InputLabel id="caldeira-recuperacao-rnc-label">
            Caldeira Recuperação
          </InputLabel>
          <Select
            labelId="caldeira-recuperacao-rnc-label"
            id="caldeira-recuperacao-rnc"
            value={valueCR}
            label="Caldeira Recuperação"
            onChange={handleChangeCR}
            startAdornment={<WaterDropOutlinedIcon className="rnc-start-icon" />}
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
      <div className="rnc-editor-section">
        <div className="rnc-editor-title">
          <span></span>
          DESCRIÇÃO DA CONDIÇÃO ENCONTRADA
        </div>

        <div className="rnc-jodit-dark">
          <JoditEditor
            ref={editor1}
            value={condicaoEncontrada}
            config={config}
            onBlur={(newContent: string) => setCondicaoEncontrada(newContent)}
            onChange={(newContent: string) => { }}
          />
        </div>
      </div>

      <div className="rnc-editor-section">
        <div className="rnc-editor-title">
          <span></span>
          RECOMENDAÇÃO DE REPARO
        </div>

        <div className="rnc-jodit-dark">
          <JoditEditor
            ref={editor2}
            value={recomendacaoReparo}
            config={config}
            onBlur={(newContent: string) => setrecomendacaoReparo(newContent)}
            onChange={(newContent: string) => { }}
          />
        </div>
      </div>

      {/* ===================================================
          BOTÕES
          =================================================== */}
      <div className="rnc-actions">
        <Button
          name="btnSalvar"
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={saveRNC}
          className="rnc-btn-save"
        >
          Salvar
        </Button>

        <Button
          name="btnWord"
          variant="outlined"
          disabled
          startIcon={<ArticleIcon />}
          onClick={ExportWord}
        >
          Exportar .DOCX
        </Button>

        <Button
          name="btnGerar"
          variant="outlined"
          disabled
          startIcon={<ArticleIcon />}
          onClick={baixartWord}
        >
          Baixar .DOCX
        </Button>

        <Button
          name="btnRR"
          variant="outlined"
          color="error"
          disabled={isDisabled}
          startIcon={<BuildIcon />}
          onClick={RR}
        >
          Abrir RR
        </Button>
      </div>
    </section>

    {/* =====================================================
        UPLOAD
        ===================================================== */}
    <section className="rnc-upload-card">
      <div className="rnc-upload-title">INCLUIR RELATÓRIOS</div>

      <div className="rnc-upload-grid">
        <label htmlFor="file-upload" className="rnc-dropzone">
          <CloudUploadIcon />
          <div>
            <strong>
              Arraste e solte os arquivos aqui ou clique para selecionar
            </strong>
            <span>Tamanho máximo: 20MB por arquivo</span>
          </div>
        </label>

        <div className="rnc-upload-controls">
          <Input
            id="file-upload"
            type="file"
            onChange={handleFileChange}
            className="rnc-file-input"
          />

          <Button
            variant="outlined"
            onClick={handleRefreshFile}
            disabled={loading}
            startIcon={<CloudUploadIcon />}
          >
            {loading ? "Carregando..." : "Atualizar arquivos"}
          </Button>
        </div>

        <Button
          variant="contained"
          color="primary"
          onClick={handleUploadS3}
          disabled={!selectedFile}
          startIcon={<CloudUploadIcon />}
          className="rnc-send-file"
        >
          Enviar Arquivo
        </Button>
      </div>

      {files.length > 0 && (
        <div className="rnc-files-list">
          {files.map((file, index) => {
            const fileName = file.split('/').pop();

            return (
              <a
                key={index}
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="rnc-file-link"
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