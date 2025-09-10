import * as rs from 'readline-sync';
import { colors } from './src/util/Colors';
import { Cliente } from './src/model/Cliente';
import { ProdutoDigital } from './src/model/ProdutoDigital';
import { ProdutoFisico } from './src/model/ProdutoFisico';
import { Carrinho } from './src/model/Carrinho';
import { Loja } from './src/model/Loja';


let loja = new Loja();
let carrinho = new Carrinho;

export function main(): void {
    let opcao;

    while (true) {
                console.log(colors.bg.black, colors.fg.bluestrong);
        console.log("* ********************************************************** *");
        console.log("*                                                            *");
        console.log("*                    Mercado Digital                         *");
        console.log("*                                                            *");
        console.log("* ********************************************************** *");
        console.log("*                                                            *");
        console.log("*                 1 - Cadastrar Cliente                      *");
        console.log("*                 2 - Cadastrar Produtos                     *");
        console.log("*                 3 - Adicionar Produto ao Carrinho          *");
        console.log("*                 4 - Listar Produtos da Loja                *");
        console.log("*                 5 - Finalizar Compra                       *");
        console.log("*                 6 - Sair                                   *");
        console.log("*                                                            *");
        console.log("* ********************************************************** *");
        console.log(colors.reset);

        opcao = rs.questionInt("Entre com a opcao desejada: ");

         if (opcao == 6) {
            console.log(colors.fg.greenstrong,
                "\nMercado Digital - Tudo ao seu alcance!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, "\n\n Cadastrar Cliente \n\n", colors.reset);

                let nome = rs.question("Digite o nome do cliente: ");
                let email = rs.question("Digite o email do cliente: ");
                let cliente = new Cliente(nome, email);
                loja.cadastrarCliente(cliente);

                keyPress();
                break;

            case 2:
                console.log(colors.fg.whitestrong, "\n\n Cadastrar Produto \n\n", colors.reset);

                let nomeProduto = rs.question("Nome do produto: ");
                let preco = rs.questionFloat("Preco: ");
                let categoria = rs.question("Categoria: ");
                let tipo = rs.question("Tipo (fisico/digital): ").toLowerCase();

                if (tipo === "fisico") {
                    let peso = rs.questionFloat("Peso (kg): ");
                    let dimensoes = rs.question("Dimensoes (cm): ");
                    let produtoFisico = new ProdutoFisico(nomeProduto, preco, categoria, peso, dimensoes);
                    loja.cadastrarProduto(produtoFisico);
                } else if (tipo === "digital") {
                    let tamanho = rs.questionFloat("Tamanho do arquivo (MB): ");
                    let formato = rs.question("Formato do arquivo: ");
                    let produtoDigital = new ProdutoDigital(nomeProduto, preco, categoria, tamanho, formato);
                    loja.cadastrarProduto(produtoDigital);
                } else {
                    console.log("Tipo inválido.");
                }

                keyPress();
                break;

            case 3:
                console.log(colors.fg.whitestrong, "\n\n Adicionar Produto ao Carrinho \n\n", colors.reset);

                let indice = rs.questionInt("Digite o numero do produto: ") - 1;
                let produto = loja.getProdutoPorIndice(indice);
                if (produto) {
                    carrinho.adicionarProduto(produto);
                }

                keyPress();
                break;

            case 4:
                console.log(colors.fg.whitestrong, "\n\n Lista de Produtos Cadastrados \n\n", colors.reset);
                loja.listarProdutos();

                keyPress();

                break;

            case 5:
                console.log(colors.fg.whitestrong, "\n\n Finalizar Compra \n\n", colors.reset);

                carrinho.listarItens();
                let total = carrinho.calcularTotal();
                console.log(`Total da compra: R$${total.toFixed(2)}`);
                carrinho.limparCarrinho();

                keyPress();
                break;

            default:
                console.log(colors.fg.whitestrong, "\n\n Opção Inválida! \n\n", colors.reset);
                keyPress();
                break;
        }
    }
    
}

/* Função com os dados da pessoa desenvolvedora */
export function sobre(): void {
    console.log("\n**********************************************************");
    console.log("Projeto Desenvolvido por: Janielle de Oliveira Brito");
    console.log("janielleoliver.brito@gmail.com");
    console.log("https://github.com/JanielleOliveira/e-commerce");
    console.log("**********************************************************");
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    rs.question("");
}

main();
