const matrizGastos = [
    ['alimentacao', 0],
    ['transporte', 0],
    ['saude', 0],
    ['lazer', 0],
    ['outros', 0],
    ['total', 0]
];
//funcoes utilitarias

const obterElemento = (id) => document.getElementById(id);
const valorNegativo = (valor) => valor < 0;
const somarValores = (total, valor) => total + valor;
const limparCampos = () => {obterElemento('valor').value = '';}
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

//obter valores do formulário
const obterValor = () => parseFloat (obterElemento('valor').value);
const obterCategoriaInformada = () => obterElemento('categoria').value;


//obter categoria da matriz
const obtercategoria = (matriz, categoria) => matriz.find((item) => item[0]  === categoria);

//atualizar valor da categoria
const atualizarValorCategoria = (categoria, valor) => categoria[1] = somarValores(categoria[1], valor);

const atualizarInterface = () => {
    matrizGastos.forEach(([nome, valor]) => {
        const elemento = obterElemento(nome);
        if (elemento) {
            elemento.textContent = `${nome.charAt(0).toUpperCase() + nome.slice(1)}: R$ ${formataMoeda(valor)}`;
        }
    });
};
// Função para adicionar gasto
function adcionarGasto(){
  const valorInformado = obterValor();
  const categoriaInformada = obterCategoriaInformada();

    if(valorNegativo(valorInformado)){
        alert('Valor inválido');
        return;
    }
    const categoria = obtercategoria(matrizGastos, categoriaInformada);
    const total = obtercategoria(matrizGastos, 'total');

    atualizarValorCategoria(categoria, valorInformado);
    atualizarValorCategoria(total, valorInformado);
    atualizarInterface();
    limparCampos();
}