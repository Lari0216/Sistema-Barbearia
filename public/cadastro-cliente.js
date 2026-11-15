
const btnCadastrar = document.getElementById('btn-cadastrar-cliente');

btnCadastrar.addEventListener('click', async () => {

    const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome: document.getElementById('cliente-nome').value,
            email: document.getElementById('cliente-email').value,
            cpf: document.getElementById('cliente-cpf').value,
            senha: document.getElementById('cliente-senha').value
        })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Cliente cadastrado com sucesso!');
        window.location.href = 'index.html';
    } else {
        alert(data.mensagem || 'Erro ao cadastrar cliente.');
        console.log(data);
    }

});
