import { valorNegativo, atualizarInterface } from "./js/utils.js";
import { Categoria, ListaGastosPorCategoria } from "./js/classes.js";
//POO


const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria('alimentacao'),
    new Categoria('transporte'),
    new Categoria('saude'),
    new Categoria('lazer'),
    new Categoria('outros'),
);


//manipulacao do DOM
const formulario = document.getElementById('form');

formulario.addEventListener('submit', (event) => {
//prevencao do comportamento padrao
  event.preventDefault();

  
  const valorInformado = formulario.elements.valor.value;
  const categoriaInformada = formulario.elements.categoria.value;

    if(valorNegativo(valorInformado)){
        alert('Valor inválido');
        return;
    }
    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
    categoria.adcionarValor(valorInformado);
    

    atualizarInterface(gastosPorCategoria);
    formulario.reset();
})


