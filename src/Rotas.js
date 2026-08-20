import express from "express"

const rotas = express.Router()

rotas.get("/conteudos", function(requisição, resposta){

})

rotas.get("/generos", function(requisição, resposta){

})

rotas.get("/conteudo:codigo", function(requisição, resposta){

})

rotas.post("/conteudo", function(requisição, resposta){

})

export default rotas