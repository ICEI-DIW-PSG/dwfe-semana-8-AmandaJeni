

const catalogo = [
  { id: 1,
    titulo: "Barbie Moda e Magia",
    tipo:"Filme",
    ano: 2010,
    generos: ["Infantil", "Aventura", "Fantasia", "Conto de Fadas"],
    nota: 8,
    assistido: true},
  { id: 2,
    titulo: "Interestelar",
    tipo:"Filme",
    ano: 2014,
    generos: ["Ficção científica", "Aventura", "Drama"],
    nota: 10,
    assistido: true},
    { id: 3,
    titulo: "Guardiões da Galáxia Vol. 3",
    tipo:"Filme",
    ano: 2023,
    generos: ["Ação", "Ficcão Científica", "Aventura", "Comédia"],
    nota: 9,
    assistido: false},
    { id: 4,
    titulo: "Gente Grande",
    tipo:"Filme",
    ano: 2010,
    generos: ["Comédia"],
    nota: 10,
    assistido: true},
    { id: 5,
    titulo: "As Branquelas",
    tipo:"Filme",
    ano: 2004,
    generos: ["Comédia"],
    nota: 10,
    assistido: true},
    { id: 6,
    titulo: "A viagem de Chihiro",
    tipo:"Filme",
    ano: 2001,
    generos: ["Fantasia", "Aventura"],
    nota: 10,
    assistido: true},
    { id: 7,
    titulo: "The Last Of Us",
    tipo:"Serie",
    ano: 2023,
    generos: ["Drama"],
    nota: 10,
    assistido: true}
];

console.log(catalogo);

if (catalogo.length > 0) {
    console.log("Título do primeiro item:", catalogo[0].titulo);
    console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);
} else {
    console.log("Catálogo vazio");
}

if (catalogo[2] && Array.isArray(catalogo[2].generos) && catalogo[2].generos[1]) {
    console.log("Segundo Gênero do terceiro item:", catalogo[2].generos[1]);
} else if (catalogo[2]) {
    console.log("O terceiro item não tem um segundo gênero.");
} else {
    console.log("Não existe um terceiro item no catálogo.");
}

//função para carregar a tela.
function carregarCatalogo() {

    let tela = "";

    let divOutput = document.getElementById("output");

    //Contadores
    let quantFilmes = 0;
    let quantSeries = 0;
    let naoAssistidos = 0;
    let somaNotas = 0;
    
    //calculos
    for(let i = 0; i < catalogo.length; i++){
        if(catalogo[i].tipo === "Filme"){
            //Contar Filmes
            quantFilmes++;
        }
        else{
            //Contas as series
            quantSeries++;
        }
        if(catalogo[i].assistido === false){
            //contar os não assistidos
            naoAssistidos++;
        }

        //somar as notas (Média geral de notas)
        somaNotas += catalogo[i].nota;
    }

    //Exibir os itens
    for(let i = 0; i < catalogo.length; i++){
        tela += `
            <div>

                <h2>${catalogo[i].titulo}</h2>

                <p><strong>Tipo:</strong> ${catalogo[i].tipo}</p>

                <p><strong>Ano:</strong> ${catalogo[i].ano}</p>

                <p><strong>Nota:</strong> ${catalogo[i].nota}</p>

                <p><strong>Gêneros:</strong> 
                    ${catalogo[i].generos.join(", ")}
                </p>

                <p><strong>Assistido:</strong> 
                    ${catalogo[i].assistido ? "Sim" : "Não"}
                </p>

                <hr>

            </div>
        `;
    }

    // MÉDIA
    let media = somaNotas / catalogo.length;

    // RANKING
    let ranking = [...catalogo];

    ranking.sort(function(a, b) {
        return b.nota - a.nota;
    });

    // RESUMO
    tela += `
        <h1>Resumo do Catálogo</h1>

        <p>
            <strong>Total de itens:</strong> 
            ${catalogo.length}
        </p>

        <p>
            <strong>Quantidade de filmes:</strong> 
            ${quantFilmes}
        </p>

        <p>
            <strong>Quantidade de séries:</strong> 
            ${quantSeries}
        </p>

        <p>
            <strong>Não assistidos:</strong> 
            ${naoAssistidos}
        </p>

        <p>
            <strong>Média das notas:</strong> 
            ${media.toFixed(1)}
        </p>
    `;


    // TOP 3
    tela += `<h2>Top 3 melhores notas</h2>`;

    for (let i = 0; i < 3; i++) {

        tela += `
            <p>
                ${i + 1}º - 
                ${ranking[i].titulo}
                (${ranking[i].nota})
            </p>
        `;
    }

    // MOSTRAR NA TELA

    if (!divOutput) {
        console.warn("Elemento #output não encontrado no DOM.");
        return;
    }

    divOutput.innerHTML = tela;
}

window.onload = carregarCatalogo;