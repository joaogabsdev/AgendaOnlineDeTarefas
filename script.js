const entrada = document.getElementById("entrada");
const botaoAdd = document.getElementById("botaoAdd");

const listaNaoConcluidas = document.getElementById("listaNaoConcluidas");
const listaConcluidas = document.getElementById("listaConcluidas");

botaoAdd.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    const texto = entrada.value.trim();

    if (texto === "") {
        mostrarAviso("O campo está vazio.");
        return;
    }

    ocultarAviso();
    criarTarefa(texto, false); 
    entrada.value = "";
}

function criarTarefa(texto, concluida) {

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = concluida;

    const span = document.createElement("span");
    span.textContent = texto;

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.classList.add("concluida");
            listaConcluidas.appendChild(li);
        } else {
            span.classList.remove("concluida");
            listaNaoConcluidas.appendChild(li);
        }
    });

    botaoEditar.addEventListener("click", function () {
        const novoTexto = prompt("Editar tarefa:", span.textContent);
        if (novoTexto !== null && novoTexto.trim() !== "") {
            span.textContent = novoTexto.trim();
        }
    });

    botaoRemover.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(botaoEditar);
    li.appendChild(botaoRemover);

    if (concluida) {
        listaConcluidas.appendChild(li);
    } else {
        listaNaoConcluidas.appendChild(li);
    }
}

function mostrarAviso(msg) {
    const aviso = document.getElementById("aviso");
    aviso.style.color = "red";
    aviso.textContent = msg;
}

function ocultarAviso() {
    document.getElementById("aviso").textContent = "";
}