/******************************************************************************************************
 * Objetivo: Arquivo responsável pelos padrões de mensagens que o projeto irá realizar, sempre no formato JSON (mensagens de erro e sucesso)
 * Data: 07/10/2025
 * Autor: Gabriel
 * Versão: 1.0.1.10
 * 
 *****************************************************************************************************/

const data_atual = new Date();

/***********************************MENSAGENS PADRONIZADAS********************************************/
const MESSAGE_HEADER = {
    development: 'Gabriel José :3',
    api_description: 'API para manipular dados de Filmes',
    status: Boolean,
    status_code: Number,
    request_date: data_atual.getTimezoneOffset(),
    items: {}
};

/*************************************MENSAGENS DE SUCESSO********************************************/
const MESSAGE_REQUEST_SUCESS = { status: true, status_code: 200, message: 'Requisição bem sucedida 🥳🎉' };

/***************************************MENSAGENS DE ERRO*********************************************/

module.exports = {
    MESSAGE_HEADER,
    MESSAGE_REQUEST_SUCESS
}