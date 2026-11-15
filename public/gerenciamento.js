
const btnlistar = document.getElementById('btn-listar');
const btnPost = document.getElementById('btnPost');
const btnPut = document.getElementById('btnPut');
const btnapagar = document.getElementById('btn-apagar');


btnPost.addEventListener('click', async () => {

    const response = await fetch('/gerenciamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
            id_clientes: document.getElementById('post-cliente').value,
            id_barbeiros: document.getElementById('post-barbeiro').value,
            id_servicos: document.getElementById('post-servico').value,
            data: document.getElementById('post-data').value,
            horario: document.getElementById('post-horario').value
        })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Agendamento cadastrado com sucesso!');
        console.log(data);
    } else {
        alert(data.mensagem || 'Erro ao cadastrar agendamento.');
        console.log(data);
    }

});


btnlistar.addEventListener('click', async () => {

    const response = await fetch('/gerenciamento', {
        credentials: 'include'
    });

    const data = await response.json();

    document.getElementById('lista').textContent =
        JSON.stringify(data, null, 2);

});


btnPut.addEventListener('click', async () => {

    const id = document.getElementById('put-id').value;

    const response = await fetch(`/gerenciamento/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
            id_clientes: document.getElementById('put-cliente').value,
            id_barbeiros: document.getElementById('put-barbeiro').value,
            id_servicos: document.getElementById('put-servico').value,
            data: document.getElementById('put-data').value,
            horario: document.getElementById('put-horario').value
        })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Agendamento atualizado com sucesso!');
        console.log(data);
    } else {
        alert(data.mensagem || 'Erro ao atualizar agendamento.');
        console.log(data);
    }

});


btnapagar.addEventListener('click', async () => {

    const id = document.getElementById('delete-id').value;

    const response = await fetch(`/gerenciamento/${id}`, {
        method: 'DELETE',
        credentials: 'include'
    });

    const data = await response.json();

    if (response.ok) {
        alert('Agendamento deletado com sucesso!');
        console.log(data);
    } else {
        alert(data.mensagem || 'Erro ao deletar agendamento.');
        console.log(data);
    }

});
