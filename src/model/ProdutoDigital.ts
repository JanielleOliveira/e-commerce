import { Produto } from './Produto';

export class ProdutoDigital extends Produto {
  private _tamanhoArquivo: number;
  private _formato: string;

  constructor(nome: string, preco: number, categoria: string, tamanhoArquivo: number, formato: string) {
    super(nome, preco, categoria);
    this._tamanhoArquivo = tamanhoArquivo;
    this._formato = formato;
  }

  exibirDetalhes(): void {
    console.log(`Produto Digital: ${this.nome}, R$${this.preco}, Tamanho: ${this._tamanhoArquivo}MB, Formato: ${this._formato}`);
  }
}
