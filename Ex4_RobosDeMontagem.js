//Produtos abstratos

// Robô Montador
class RoboMontador{
    montar(){
        throw new Error("O método montar deve ser implementado");
    }
}

// Robô Inspetor
class RoboInspetor{
    inspecionar(){
        throw new Error("O método inspecionar deve ser implementado");
    }
}

//Implmentacoes

//Robo montador
class RoboMontadorAutomotivo extends RoboMontador{
    montar(){
        console.log("Robô montando carros na linha automotiva");
    }
}

//Robo Inspetor
class RoboInspetorAutomotivo extends RoboInspetor{
    inspecionar(){
        console.log("Robô inspecionando peças automotivas");
    }
}

//Fabrica Abstrata
class FabricaRobos{

    criarRoboMontador(){
        throw new Error("Método deve ser implementado");
    }

    criarRoboInspetor(){
        throw new Error("Método deve ser implementado");
    }
}

//Fabrica automotiva
class FabricaAutomotiva extends FabricaRobos{

    criarRoboMontador(){
        return new RoboMontadorAutomotivo();
    }

    criarRoboInspetor(){
        return new RoboInspetorAutomotivo();
    }
}

//Fabrica Eletronica
class FabricaEletronica extends FabricaRobos{

    criarRoboMontador(){
        return new RoboMontadorEletronico();
    }

    criarRoboInspetor(){
        return new RoboInspetorEletronico();
    }
}


//Cliente
class LinhaProducao{

    constructor(fabrica){
        this.fabrica = fabrica;
    }

    iniciarProducao(){

        const montador = this.fabrica.criarRoboMontador();
        const inspetor = this.fabrica.criarRoboInspetor();

        montador.montar();
        inspetor.inspecionar();
    }
}

//Usabilidade
const linha = "automotiva";

let fabrica;

if(linha === "automotiva") {
    fabrica = new FabricaAutomotiva();
} 
else{
    fabrica = new FabricaEletronica();
}

const producao = new LinhaProducao(fabrica);
producao.iniciarProducao();