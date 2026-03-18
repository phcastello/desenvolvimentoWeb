class Endereco {
    rua: string;
    numero: number;
    cidade: string;
    estado: string;

    constructor(rua: string, numero: number, cidade: string, estado: string) {
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
        this.estado = estado;
    }
}

class Telefone {
    ddd: string;
    numero: number;
    tipo: string;

    constructor(ddd: string, numero: number, tipo: string) {
        this.ddd = ddd;
        this.numero = numero;
        this.tipo = tipo;
    }
}

class Cliente {
    nome: string;
    cpf: number;
    data_nascimento: number;
    sexo: string;
    endereco: Endereco;
    telefones: Telefone[];

    constructor(
        nome: string,
        cpf: number,
        data_nascimento: number,
        sexo: string,
        endereco: Endereco,
        telefones: Telefone[]
    ) {
        this.nome = nome;
        this.cpf = cpf;
        this.data_nascimento = data_nascimento;
        this.sexo = sexo;
        this.endereco = endereco;
        this.telefones = telefones;
    }
}

class Produto {
    codigo: number;
    descricao: string;
    valor: number;

    constructor(codigo: number, descricao: string, valor: number) {
        this.codigo = codigo;
        this.descricao = descricao;
        this.valor = valor;
    }
}

class Venda {
    codigo: number;
    data: number;
    cliente: Cliente;
    produtos: Produto[];

    constructor(codigo: number, data: number, cliente: Cliente, produtos: Produto[]) {
        this.codigo = codigo;
        this.data = data;
        this.cliente = cliente;
        this.produtos = produtos;
    }

    calcularTotal(): number {
        let total: number = 0;

        for (let i = 0; i < this.produtos.length; i++) {
            total = total + this.produtos[i].valor;
        }

        return total;
    }
}

const endereco1 = new Endereco("Rua das Flores", 123, "Toledo", "PR");

const telefone1 = new Telefone("45", 999999999, "celular");
const telefone2 = new Telefone("45", 33334444, "residencial");

const cliente1 = new Cliente(
    "Pedro",
    12345678900,
    20040101,
    "Masculino",
    endereco1,
    [telefone1, telefone2]
);

const produto1 = new Produto(1, "Mouse", 80);
const produto2 = new Produto(2, "Teclado", 120);
const produto3 = new Produto(3, "Mousepad", 30);

const venda1 = new Venda(1001, 20260318, cliente1, [produto1, produto2, produto3]);

console.log("Cliente:", venda1.cliente.nome);
console.log("Cidade:", venda1.cliente.endereco.cidade);
console.log("Total da venda:", venda1.calcularTotal());