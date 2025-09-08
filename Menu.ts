import rs = require("readline-sync");
import { colors } from "./util/Colors";

export function main() {

    let opcao: number;

    while (true) {

        console.log(colors.bg.black, colors.fg.bluestrong);
        console.log("* ********************************************************** *");
        console.log("*                                                            *");
        console.log("*                       E-mente                              *");
        console.log("*                                                            *");
        console.log("* ********************************************************** *");
        console.log("*                                                            *");
        console.log("*                 1 - Criar Produto                          *");
        console.log("*                 2 - Listar Produtos                        *");
        console.log("*                 3 - Buscar Produto por Numero              *");
        console.log("*                 4 - Atualizar Dados do Produto             *");
        console.log("*                 5 - Deletar Produto                        *");
        console.log("*                 6 - Sair                                   *");
        console.log("*                                                            *");
        console.log("* ********************************************************** *");
        console.log("                                                            ",

            colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = rs.questionInt();
        if (opcao == 6) {
            console.log(colors.fg.blue,
                "\nE-mente - Sua mente conecta!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch(opcao){

            case 1:
                console.log("\n\n Criar Produto \n\n");
                break;
            case 2:
                console.log("\n\n Listar Produtos \n\n");
                break;
            case 3:
                console.log("\n\n Buscar Produto por Numero \n\n");
                break;
            case 4:
                console.log("\n\n Atualizar Dados do Produto \n\n");
                break;
            case 5:
                console.log("\n\n Deletar Produto \n\n");
                break;
            default:
                console.log("\n\n Opção Invalida! \n\n");
                break;
        }

    }
    
}

export function sobre(): void {
        console.log("\n**********************************************************");
        console.log("Projeto Desenvolvido por: Janielle de Oliveira Brito");
        console.log("janielleoliver.brito@gmail.com");
        console.log("https://github.com/JanielleOliveira/projeto-conta-bancaria");
        console.log("**********************************************************");
    }

main();