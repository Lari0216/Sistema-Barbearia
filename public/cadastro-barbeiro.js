
const btnCadastrar = document.getElementById('btn-cadastrar-barbeiro');

btnCadastrar.addEventListener('click', async () => {

    const response = await fetch('http://localhost:3000/registerbarbeiro', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome: document.getElementById('barbeiro-nome').value,
            email: document.getElementById('barbeiro-email').value,
            cpf: document.getElementById('barbeiro-cpf').value,
            senha: document.getElementById('barbeiro-senha').value
        })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Barbeiro cadastrado com sucesso!');
        window.location.href = 'index.html';
    } else {
        alert(data.mensagem || 'Erro ao cadastrar barbeiro.');
        console.log(data);
    }

});
