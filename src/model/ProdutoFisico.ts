import { Produto } from './Produto';

export class ProdutoFisico extends Produto {
  private _peso: number;
  private _dimensoes: string;

  constructor(nome: string, preco: number, categoria: string, peso: number, dimensoes: string) {
    super(nome, preco, categoria);
    this._peso = peso;
    this._dimensoes = dimensoes;
  }

  exibirDetalhes(): void {
    console.log(`Produto Físico: ${this.nome}, R$${this.preco}, Peso: ${this._peso}kg, Dimensões: ${this._dimensoes}`);
  }
}
