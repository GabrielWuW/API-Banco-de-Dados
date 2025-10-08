/******************************************************************************************************
 * Objetivo: Arquivo responsável pela manipulação de dados entre o app e a MODEL para o CRUD de filmes.
 * Data: 07/10/2025
 * Autor: Gabriel
 * Versão: 1.0.1.10
 * 
 *****************************************************************************************************/

//Import da model do DAO do Filme
const filmeDAO = require('../../model/DAO/filme.js');

//Import do arquivo de mensagens
const MESSAGES = require('../modulo/config_messages.js');

// Retorna uma lista de todos os filmes
const listarFilmes = async function () {
    let resultFilmes = await filmeDAO.getSelectAllMovies();

    if(resultFilmes) {
        if (resultFilmes.length > 0) {
            MESSAGES.MESSAGE_HEADER.status       = MESSAGES.MESSAGE_REQUEST_SUCESS.status;
            MESSAGES.MESSAGE_HEADER.status_code  = MESSAGES.MESSAGE_REQUEST_SUCESS.status_code;
            MESSAGES.MESSAGE_HEADER.items.filmes = resultFilmes;
            return MESSAGES.MESSAGE_HEADER
        };
    };
};

//Retorna um filme filtrando pelo ID
const buscarFilmeId = async function () {

};

//Insere um filme
const inserirFilme = async function (filme) {

};

//Atualiza um filme buscando pelo ID
const atualizarFilme = async function (filme, id) {

};

//Exclui um filme buscando pelo id
const exluirFilme = async function (id) {

};

module.exports = {
    listarFilmes,
}