export class Cliente {
  private _nome: string;
  private _email: string;

  constructor(nome: string, email: string) {
    this._nome = nome;
    this._email = email;
  }

  exibirInfo(): void {
    console.log(`Cliente: ${this._nome}, Email: ${this._email}`);
  }

  public get nome(): string {
    return this._nome;
  }
}
