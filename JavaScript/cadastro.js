function cadastrarCliente(nome) {
    if (nome.trim() === "") {
        return "ERRO: Digite o nome!";
    }

    return "Cliente cadastrado: " + nome;
}

console.log(cadastrarCliente(""));
console.log(cadastrarCliente("   "));
