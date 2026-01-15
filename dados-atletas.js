class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria() {
        const idade = this.idade;
        if (idade <= 9 && idade <= 11) return "Infantil";
        else if (idade <= 13) return "Juvenil";
        else if (idade <= 15) return "Intermediário";
        else if (idade <= 30) return "Adulto";
        return "Sem categoria";
    }
    calculaIMC() {
        return this.peso / (this.altura * this.altura);
    }
    calculaMediaValida() {
        const notasOrdenadas = [...this.notas].sort((a,b) => a - b);
        const notasComputadas = notasOrdenadas.slice(1, notasOrdenadas.length - 1);
        const somaNotas = notasComputadas.reduce((acc, n) => acc + n, 0);

        return (somaNotas / notasComputadas.length).toFixed(8);
    }
    obtemNomeAtleta() {
        return this.nome;
    }
    obtemIdadeAtleta() {
        return this.idade;
    }
    obtemPesoAtleta() {
        return this.peso;
    }
    obtemAlturaAtleta() {
        return this.altura;
    }
    obtemNotasAtleta() {
        return this.notas.join(", ");
    }
    obtemCategoria() {
        return this.calculaCategoria();
    }
    obtemIMC() {
        return this.calculaIMC();
    }
    obtemMediaValida() {
        return this.calculaMediaValida();
    }
}

const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

console.log("Nome: " + atleta.obtemNomeAtleta());
console.log("Idade: " + atleta.obtemIdadeAtleta());
console.log("Peso: " + atleta.obtemPesoAtleta());
console.log("Altura: " + atleta.obtemAlturaAtleta());
console.log("Notas: " + atleta.obtemNotasAtleta());
console.log("Categoria: " + atleta.obtemCategoria());
console.log("IMC: " + atleta.obtemIMC());
console.log("Média Válida: " + atleta.obtemMediaValida());
