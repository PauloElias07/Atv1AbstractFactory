//Produtos abstratos
// Botão
class Botao{
    renderizar(){
        throw new Error("O método renderizar deve ser implementado");
    }
}

// Janela
class Janela{
    abrir(){
        throw new Error("O método abrir deve ser implementado");
    }
}

//Implementacao Windows
class BotaoWindows extends Botao{
    renderizar(){
        console.log("Renderizando botão no estilo Windows");
    }
}

class JanelaWindows extends Janela{
    abrir(){
        console.log("Abrindo janela no estilo Windows");
    }
}

//Implementacao Mac
class BotaoMac extends Botao{
    renderizar(){
        console.log("Renderizando botão no estilo Mac");
    }
}

class JanelaMac extends Janela{
    abrir(){
        console.log("Abrindo janela no estilo Mac");
    }
}

//Implementacao Linux
class BotaoLinux extends Botao{
    renderizar(){
        console.log("Renderizando botão no estilo Linux");
    }
}

class JanelaLinux extends Janela{
    abrir(){
        console.log("Abrindo janela no estilo Linux");
    }
}

//Fabrica abstrata
class FabricaInterface{
    criarBotao(){
        throw new Error("Método deve ser implementado");
    }

    criarJanela(){
        throw new Error("Método deve ser implementado");
    }
}

//Fabrica concreta Windows
class FabricaWindows extends FabricaInterface{

    criarBotao(){
        return new BotaoWindows();
    }
    criarJanela(){
        return new JanelaWindows();
    }
}

//Fabrica concreta Mac
class FabricaMac extends FabricaInterface{

    criarBotao(){
        return new BotaoMac();
    }
    criarJanela(){
        return new JanelaMac();
    }
}

//Fabrica concreta Linux
class FabricaLinux extends FabricaInterface{

    criarBotao(){
        return new BotaoLinux();
    }
    criarJanela(){
        return new JanelaLinux();
    }
}

//Cliente
class Sistema {

    constructor(fabrica){
        this.fabrica = fabrica;
    }

    criarInterface(){

        const botao = this.fabrica.criarBotao();
        const janela = this.fabrica.criarJanela();

        botao.renderizar();
        janela.abrir();
    }
}

//Usabilidade
const sistemaOperacional = "Windows";

let fabrica;

if(sistemaOperacional === "Windows"){
    fabrica = new FabricaWindows();
}

else if(sistemaOperacional === "Mac"){
    fabrica = new FabricaMac();
}

else{
    fabrica = new FabricaLinux();
}

const sistema = new Sistema(fabrica);
sistema.criarInterface();