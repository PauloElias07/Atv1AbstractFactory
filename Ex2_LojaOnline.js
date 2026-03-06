//Produtos abstratos

//Cartao de credito
class Cartao{
    pagar(valor){
        throw new Error("O Metodo pagar deve ser implementado!");
    }
}

//Boleto
class Boleto{
    pagar(valor){
        throw new Error("O metodo pagar deve ser implementado!");
    }
}

//Implementacao Banco A
class CartaoCreditoBancoA extends Cartao{
    pagar(valor){
        console.log(`Pagamento de R$${valor} realizado com o cartao banco A`);
    }
}

class BoletoBancoA extends Boleto{
    pagar(valor){
        console.log(`Pagamento de R$${valor} realizado por boleto no Banco A`);
    }
}

//Implementacao Banco B
class CartaoCreditoBancoB extends Cartao{
    pagar(valor){
        console.log(`Pagamento de R$${valor} realizado com o cartao do Banco B`);
    }
}
class BoletoBancoB extends Boleto{
    pagar(valor){
        console.log(`Pagamento de R$${valor} realizado por boleto no Banco B`);
    }
}

//Fabrica Abstrata
class FabricaBanco{
    criarCartaoCredito(){
        throw new Error("O metodo deve ser implemntado");
    }
    criarBoleto(){
        throw new Error("O metodo deve ser implementado");
    }
}

//Fabrica do banco A
class FabricaBancoA extends FabricaBanco{
    criarCartaoCredito(){
        return new CartaoCreditoBancoA();
    }
    criarBoleto(){
        return new BoletoBancoA();
    }
}

//Fabrica do banco B
class FabricaBancoB extends FabricaBanco{
    criarCartaoCredito(){
        return new CartaoCreditoBancoB();
    }
    criarBoleto(){
        return new BoletoBancoB();
    }
}

//Cliente
class LojaOnline{
    constructor(FabricaBanco){
        this.FabricaBanco = FabricaBanco;
    } 

    realizarPagamento(valor, metodo){
        if(metodo == "cartao"){
            const cartao = this.FabricaBanco.criarCartaoCredito();
            cartao.pagar(valor);
        }
        if(metodo == "boleto"){
            const boleto = this.FabricaBanco.criarBoleto();
            boleto.pagar(valor);
        }
    }
}

//Utilizacao
const banco = "B";

let fabrica;

if(banco == "B"){
    fabrica = new FabricaBancoA();
}else{
    fabrica = new FabricaBancoB();
}

const loja = new LojaOnline(fabrica);

loja.realizarPagamento(155, "cartao");
loja.realizarPagamento(232, "boleto");