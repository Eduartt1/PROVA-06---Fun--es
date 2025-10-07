let tarefas = []

let adicionarTarefa = function(tarefa) {
    tarefas.push(tarefa)
    console.log(`Tarefa "${tarefa}" adicionada!`)
}

let listarTarefas = () => {
    console.log("Lista de Tarefas:")
    tarefas.forEach((tarefa, index) => {
        console.log(`${index + 1} - ${tarefa}`)
    })
}

function manipularTarefa(indice, callback) {
    if (indice >= 0 && indice < tarefas.length) {
        callback(indice)
    } else {
        console.log("Índice inválido!")
    }
}

let removerTarefa = (indice) => {
    let removida = tarefas.splice(indice, 1)
    console.log(`Tarefa "${removida}" removida!`)
}

let atualizarTarefa = (indice) => {
    let tarefaNova = prompt("Digite a nova tarefa:")
    let antiga = tarefas[indice]
    tarefas[indice] = tarefaNova
    console.log(`Tarefa "${antiga}" atualizada para "${tarefaNova}"`)
}

let concluirTarefa = (indice) => {
    tarefas[indice] = tarefas[indice] + " ✅"
    console.log(`Tarefa "${tarefas[indice]}" concluída!`)
}

let continuar = true

while (continuar) {
    let acao = prompt(
        "Escolha o que você deseja fazer?\n1 - Adicionar\n2 - Listar\n3 - Remover\n4 - Atualizar\n5 - Concluir\n6 - Sair"
    )

    switch (acao) {
        case "1":
            let tarefaNova = prompt("Digite a tarefa:")
            adicionarTarefa(tarefaNova)
            break
        case "2":
            listarTarefas()
            break
        case "3":
            listarTarefas()
            let remover = parseInt(prompt("Digite o número da tarefa que quer remover:")) - 1
            manipularTarefa(remover, removerTarefa)
            break
        case "4":
            listarTarefas()
            let atualizar = parseInt(prompt("Digite o número da tarefa que quer atualizar:")) - 1
            manipularTarefa(atualizar, atualizarTarefa)
            break
        case "5":
            listarTarefas()
            let concluir = parseInt(prompt("Digite o número da tarefa que quer concluir:")) - 1
            manipularTarefa(concluir, concluirTarefa)
            break
        case "6":
            continuar = false
            console.log("Até a próxima...")
            break
        default:
            console.log("Opção inválida!")
    }
}