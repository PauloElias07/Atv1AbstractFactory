//Produtos abstratos

// Carro
class Carro {
  dirigir() {
    console.log("Carro andando na estrada");
  }
}

// Onibus
class Onibus {
  transportar() {
    console.log("Ônibus transportando passageiros");
  }
}

// Helicoptero
class Helicoptero {
  voar() {
    console.log("Helicóptero voando");
  }
}

// Aviao
class Aviao {
  decolar() {
    console.log("Avião decolando");
  }
}

//Fabrica Abstrata
class FabricaTransporte {

  criarCarro() {
    throw new Error("Método deve ser implementado");
  }

  criarOnibus() {
    throw new Error("Método deve ser implementado");
  }

  criarHelicoptero() {
    throw new Error("Método deve ser implementado");
  }

  criarAviao() {
    throw new Error("Método deve ser implementado");
  }

}

//Fabrica Terrestre
class FabricaTerrestre extends FabricaTransporte {

  criarCarro() {
    return new Carro();
  }

  criarOnibus() {
    return new Onibus();
  }

  criarHelicoptero() {
    throw new Error("Transporte aéreo não disponível");
  }

  criarAviao() {
    throw new Error("Transporte aéreo não disponível");
  }

}

//Fabrica Aerea
class FabricaAerea extends FabricaTransporte {

  criarCarro() {
    throw new Error("Transporte terrestre não disponível");
  }

  criarOnibus() {
    throw new Error("Transporte terrestre não disponível");
  }

  criarHelicoptero() {
    return new Helicoptero();
  }

  criarAviao() {
    return new Aviao();
  }

}

//Cliente
function appMobilidade(tipo) {

  let fabrica;

  if (tipo === "terrestre") {
    fabrica = new FabricaTerrestre();

    const carro = fabrica.criarCarro();
    const onibus = fabrica.criarOnibus();

    carro.dirigir();
    onibus.transportar();
  }

  if (tipo === "aereo") {
    fabrica = new FabricaAerea();

    const helicoptero = fabrica.criarHelicoptero();
    const aviao = fabrica.criarAviao();

    helicoptero.voar();
    aviao.decolar();
  }

}

//Aplicativo
appMobilidade("terrestre");

console.log("-----");

appMobilidade("aereo");