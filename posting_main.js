// Seletores — entrada
const postForm            = document.querySelector('#post-form');
const titulo              = document.querySelector('#titulo');
const conteudo            = document.querySelector('#conteudo');
const btnPostar           = document.querySelector('#btn-postar');

// Seletores — saída
const renderizadorTitulo  = document.querySelector('#renderizador-titulo');
const renderizadorConteudo = document.querySelector('#renderizador-conteudo');
const resultadoSection    = document.querySelector('#resultado-section');
const resultadoId         = document.querySelector('.resultado-id');

// Evento de submit
postForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Monta o objeto do post
    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };

    // Estado de carregamento
    btnPostar.textContent = 'Publicando...';
    btnPostar.disabled = true;

    // Fetch POST
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
    })
        .then(response => response.json())
        .then(json => {
            // Renderiza o retorno
            renderizadorTitulo.innerHTML = data.title;
            renderizadorConteudo.innerHTML = data.body;
            resultadoId.textContent = `ID retornado pela API: ${json.id}`;

            // Exibe a seção de resultado
            resultadoSection.classList.add('visivel');

            // Rola suavemente até o resultado
            resultadoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        })
        .catch(error => {
            console.error('Erro ao publicar:', error);
            alert('Ocorreu um erro ao publicar. Tente novamente.');
        })
        .finally(() => {
            btnPostar.textContent = 'Publicar post';
            btnPostar.disabled = false;
        });
});
