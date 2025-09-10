export abstract class Produto {
  protected _nome: string;
  protected _preco: number;
  protected _categoria: string;

  constructor(nome: string, preco: number, categoria: string) {
    this._nome = nome;
    this._preco = preco;
    this._categoria = categoria;
  }

  abstract exibirDetalhes(): void;

  get nome(): string {
    return this._nome;
  }
  set nome(nome: string){
    this._nome = nome
  }

  get preco(): number {
    return this._preco;
  }
  set preco(preco: number){
    this._preco = preco;
  }

}
