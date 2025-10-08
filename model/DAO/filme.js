/***********************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD de dados no MySQL referente ao filme.
 * Data: 01/10/2025
 * Autor: Gabriel
 * Versão: 1.0.1.10
 * 
 **********************************************************************************/
/*
    __Exemplos de dependencias para conexão com o Banco de Dados__

    -- BANCOS DE DADOS RELACIONAIS --
    * Sequelize -> Foi utilizado em muitos projetos desde o inicio do node;
    * Prisma    -> É uma dependencia atual que trabalha com banco de dados (MySQL, PostgreSQL, SQL Server) (SQL ou ORM);
       - npm install prisma --save          -> Instalar o prisma (Conexão com o Database);
       - npm install @prisma/client --save  -> Instalar o cliente do prisma (Executar scripts SQL no BD);
       - npx prisma init                    -> Prompt de comando para iniciar o prisma no projeto;
       - npx prisma migrate dev             -> Realiza o sincronismo entre o prisma e o BD (CUIDADO, nesse processo você poderá perder dados reais do BD, pois ele pega 
                                               e cria as tabelas programadas no ORM schema.prisma);
       - npx prisma generate                -> Apenas realiza o sincronismo entre o prisma e o BD, geral usamos para rodar o projeto em um PC novo;
     
    * Knex      -> É uma dependencia atual que trabalha com MySQL;

    -- BANCOS DE DADOS NÃO RELACIONAIS --
    * Mongoose  -> É uma dependencia para o Mongo DB;

*/

//$queryRawUnsafe()   -> permite executar um script SQL de uma variável e que 
//                       retorna valores do banco (SELECT)

//$executeRawUnsafe() -> permite executar um script SQL de uma variável e que NÃO
//                       retorna valores do banco (INSERT, UPDATE e DELETE)

//$queryRaw()         -> permite executar um script SQL SEM estar em uma variável e que 
//                       retorna valores do banco (SELECT), faz tratamento de segurança contra SQL Injection

//$executeRaw()       -> permite executar um script SQL SEM estar em uma variável e que NÃO retorna valores 
//                       do banco (INSERT, UPDATE e DELETE), faz tratamento de segurança contra SQL Injection

//import da dependencia do prisma que permite a execução de script SQL no BD
const { PrismaClient } = require('../../generated/prisma');

//Cria um novo objeto baseado na classe do PrismaClient
const prisma = new PrismaClient();

//Retorna uma lista de todos os filmes do banco de dados
const getSelectAllMovies = async function () {
    try {
        //Script SQL
        let sql = `select * from tbl_filme order by id desc`;

        //Encaminhando o script para o banco de dados
        let result = await prisma.$queryRawUnsafe(sql);

        //console.log(result)
        if (Array.isArray(result)) {
            return result;
        } else {
            return false;
        };
    } catch (error) {
        //console.log(error);
        return false;
    }
};

//Retorna um filme filtrando pelo ID do banco de dados
const getSelectByIdMovies = async function (id) {
    try {
        //Script SQL
        let sql = `select * from tbl_filme where id=${id}`;

        //Encaminhando o script para o banco de dados
        let result = await prisma.$queryRawUnsafe(sql);

        //console.log(result)
        if (Array.isArray(result)) {
            return result;
        } else {
            return false;
        };
    } catch (error) {
        //console.log(error);
        return false;
    }
};

//Insere um filme novo no banco de dados
const setInsertMovies = async function () {

};

//Altera um filme no banco de dados
const setUpdateMovies = async function (id) {

};

//Exclui um filme pelo id no banco de dados
const setDeleteMovie = async function (id) {

};

module.exports = {
    getSelectAllMovies,
    getSelectByIdMovies,
};