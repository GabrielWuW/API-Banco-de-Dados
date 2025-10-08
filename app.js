/******************************************************************************************************
 * Objetivo: Arquivo responsável pelas requisições da API da locadora de filmes
 * Data: 07/10/2025
 * Autor: Gabriel
 * Versão: 1.0.1.10
 * 
 *****************************************************************************************************/

//Importando as dependencias da API
const express = require('express');             //Responsavel pela API
const cors = require('cors');                   //Responsavel pelas permissões da API (APP)
const bodyParser = require('body-parser');      //Responsavel por gerenciar a chegada dos dados da API com o front

const filme = require('./controller/filme/controller_filme.js');  //import do arquivo de funções

//Retorna a porta do servidor atual ou colocamos uma porta local
const PORT = process.PORT || 8080;

//Criando uma instancia de uma classe do express
const app = express();

//Configuração de permissões
app.use((request, response, next) => {
    response.header('Access-Control-Allow-Origin', '*');    //Servidor de origem da API
    response.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'); //Verbos permitidos na API

    app.use(cors()); //Carrega as configurções no CORS da API 
    next(); // Próximo, carregar os próximos endpoints
});

const controllerFilme = require('./controller/filme/controller_filme.js');

//EndPoinnts para a rota de Filme
app.get('/v1/locadora/filme', cors(), async function (request, response) {
    let filme = await controllerFilme.listarFilmes();
    response.status(filme.status_code);
    response.json(filme);
});

app.get('/v1/locadora/filme/:id', cors(), async function (request, response) {
    //Recebe o ID encaminhado via parametro na requisição
    let idFilme = request.params.id;
    let filme = await controllerFilme.buscarFilmeId(idFilme);
    response.status(filme.status_code);
    response.json(filme);
});

app.listen(PORT, function () {
    console.log(`API rodando em http://localhost:${PORT}`);
});