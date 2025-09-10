import { Produto } from "./Produto";

export class Carrinho {
    private _itens: Produto[] = [];


    constructor(itens: Produto[]=[]) {
        this._itens = itens;

    }

    public get itens() {
        return this._itens;
    }
    public set itens(_itens: Produto[]) {
        this._itens = this.itens;
    }
    

    //Sobrecarga

    adicionarProduto(produto: Produto): void {
        this._itens.push(produto);
        console.log("Produto: " + Produto.name +" Adicionado ao Carrinho!");
    }

    public calcularTotal(): number {
        let total = this._itens.reduce((total, itens) => total + itens.preco, 0);
        return total;
    }

    listarItens() {
       for(let itens of this.itens){
        itens.exibirDetalhes();

       }
    }

    limparCarrinho(): void {
        this.itens = [];
    }



}