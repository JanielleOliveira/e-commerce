import { colors } from './../util/Colors';
import { Cliente } from './Cliente';
import { Produto } from './Produto';

export class Loja {
   
    private clientes: Cliente[] = [];
    private produtos: Produto[] = [];

    cadastrarCliente(cliente: Cliente): void {
        this.clientes.push(cliente);
        console.log(colors.fg.green, "\nO Cliente: " + cliente.nome + " Cadastrado com sucesso!", colors.reset);
    }

    cadastrarProduto(produto: Produto): void {
        this.produtos.push(produto);
        console.log(colors.fg.green, "\nProduto: " + produto.nome + " Cadastrado com sucesso!", colors.reset);
    }

     listarProdutos() {

    if (this.produtos.length === 0) {
      console.log("Nenhum produto foi cadastrado ainda.");
      return;
    }

    this.produtos.forEach((produto, index) => {
      console.log(`${index + 1} - ${produto.nome} - R$${produto.preco.toFixed(2)}`);
      produto.exibirDetalhes(); // Polimorfismo: chama o método específico da subclasse
      console.log("----------------------------------------");
    });
    }

    getProdutoPorIndice(indice: number): Produto | undefined {
        return this.produtos[indice];
    }
}
