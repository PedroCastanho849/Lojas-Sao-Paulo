function enviar() {
    const input = document.getElementById("textoContato");
    const status = document.getElementById("statusContato");

    if (input.value === "") {
        status.textContent = "Campo Incompleto.";
        status.style.color = "red";
    } else {
        input.value = "";
        status.textContent = "Resposta enviada com sucesso!"
        status.style.color = "green";
    }
}