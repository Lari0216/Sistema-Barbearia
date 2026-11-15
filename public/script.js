
const btnLogin = document.getElementById('btn-login');

btnLogin.addEventListener('click', async () => {

    const tipo = document.getElementById('login-tipo').value;
    const nome = document.getElementById('login-nome').value;
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;
    const rota = tipo === 'cliente' ? '/login' : '/loginbarbeiro';

    const response = await fetch(rota, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
            nome: nome,
            email: email,
            senha: senha
        })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Login realizado com sucesso!');
        window.location.href = 'painel.html';
    } else {
        alert(data.mensagem || data.message || 'Erro ao realizar login.');
        console.log(data);
    }

});
