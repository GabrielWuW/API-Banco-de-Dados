/******************************************************************************************************
 * Objetivo: Arquivo responsável pelos padrões de mensagens que o projeto irá realizar, sempre no formato JSON (mensagens de erro e sucesso)
 * Data: 07/10/2025
 * Autor: Gabriel
 * Versão: 1.0.1.10
 * 
 *****************************************************************************************************/

const data_atual = new Date();

/***********************************MENSAGENS PADRONIZADAS********************************************/
const DEFAULT_HEADER = {
    development: 'Gabriel José :3',
    api_description: 'API para manipular dados de Filmes',
    status: Boolean,
    status_code: Number,
    request_date: data_atual.toString(),
    items: {}
};

/*************************************MENSAGENS DE SUCESSO********************************************/
const SUCESS_REQUEST = { status: true, status_code: 200, message: 'Requisição bem sucedida 🥳🎉' };

/***************************************MENSAGENS DE ERRO*********************************************/
const ERROR_NOT_FOUND = {
    status: false,
    status_code: 404,
    message: 'Não foram encontrados dados de retorno'
};

const ERROR_INTERNAL_SERVER_CONTROLLER = {
    status: false,
    status_code: 500,
    message: 'NÃO FOI POSSÍVEL PROCESSAR A REQUISIÇÃO DEVIDO A ERROS INTERNOS NO SERVIDOR!!! (CONTROLLER)'
};

const ERROR_INTERNAL_SERVER_MODEL = {
    status: false,
    status_code: 500,
    message: 'NÃO FOI POSSÍVEL PROCESSAR A REQUISIÇÃO DEVIDO A ERROS INTERNOS NO SERVIDOR!!! (MODELAGEM DE DADOS)'
};

const ERROR_REQUIRED_FIELDS = {
    status: false,
    status_code: 400,
    message: 'Não foi possivel processar a requisição pois existem campos obrigatorios que devem ser encaminhados e atendidos conforme a documentação'
};

module.exports = {
    DEFAULT_HEADER,
    SUCESS_REQUEST,
    ERROR_NOT_FOUND,
    ERROR_INTERNAL_SERVER_CONTROLLER,
    ERROR_INTERNAL_SERVER_MODEL,
    ERROR_REQUIRED_FIELDS
};