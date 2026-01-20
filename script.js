async function traduzirTexto(texto) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(texto)}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data[0].map(item => item[0]).join('');
    } catch (error) {
        console.error("Erro na tradução:", error);
        return texto;
    }
}
async function buscar() {
    const container = document.getElementById('apod-container');
    const apiKey = 'h8rSfk2fLorfX4PfIgJL1hWG3Ozj6d5QlLKvd9UJ';
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        const tituloTraduzido = await traduzirTexto(data.title);
        const explicacaoTraduzida = await traduzirTexto(data.explanation);
        if (data.media_type === 'image') {
            container.innerHTML = `
                        <div class="card">
                            <img src="${data.url}" id="nasa-image" alt="${data.title}">
                            <div class="content">
                                <div class="date">${new Date(data.date).toLocaleDateString('pt-BR')}</div>
                                <h1>${tituloTraduzido}</h1>
                                <p>${explicacaoTraduzida}</p>
                            </div>
                        </div>
                    `;
        } else {
            container.innerHTML = `
                        <div class="card">
                            <div class="content">
                                <h1>${tituloTraduzido}</h1>
                                <p>O conteúdo de hoje é um vídeo: <a href="${data.url}" target="_blank">Clique aqui para ver</a></p>
                                <p>${explicacaoTraduzida}</p>
                            </div>
                        </div>
                    `;
        }
    } catch (error) {
        container.innerHTML = "<p>Erro ao conectar com a NASA. Tente novamente mais tarde.</p>";
        console.error(error);
    }
}
buscar();
