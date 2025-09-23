export class Categoria {
    //encapsulamento com campos privados
    #nome;
    #valor;
    constructor(nome){
        this.#nome = nome;
        this.#valor = 0;
    }
    //uso de getters
    get valor(){
        return this.#valor;
    }
    get nome(){
        return this.#nome;
    }
    //manipulacao do estado
    adcionarValor(valor){
        this.#valor += parseFloat(valor);
    }
    
}

export class ListaGastosPorCategoria {
    #categorias;
    //rest operator
    constructor(...categorias){
        this.#categorias = categorias;
    }
    //Programacao Funcional
    get categorias(){
        return this.#categorias;
    }
    obterCategoriaPorNome(nome){
        return this.#categorias.find((categoria) => categoria.nome === nome);
    }
    obterTotal(){
        //reducao de dados com reduce
        return  this.#categorias.reduce((total, categoria) => total + categoria.valor, 0);
    }
}