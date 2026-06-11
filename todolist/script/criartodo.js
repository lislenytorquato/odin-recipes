class Todo{
    titulo
    descricao
    dataFinal
    diaInteiro
    lista

    constructor(titulo,descricao,dataFinal,diaInteiro,lista){
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataFinal = dataFinal;
        this.diaInteiro = diaInteiro;
        this.lista = lista
    }

}


  const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const dataFinal = document.getElementById("data-final");
const diaInteiro = document.getElementById("dia-inteiro");
const listas = document.getElementById("listas");
const listaAtual = document.getElementById("lista-atual");
const tarefa = document.getElementsByClassName("tarefa");
const div = document.getElementById("conteudo-da-div");

const salvar = document.getElementById("salvar-botao");


salvar.addEventListener("click",()=>{


    
   const todo = new Todo(titulo.value,descricao.value,dataFinal.value,diaInteiro.value,listaAtual.value);
   const H2 = document.createElement("h2").textContent = titulo.value;
   div.textContent = "";
    div.append(H2);

   

   
});
   
   