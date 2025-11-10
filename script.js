const btn = document.getElementById("btnLocalizar");
const resultado = document.getElementById("resultado");
const mapElement = document.getElementById("map");

let map; // Variável para guardar a instância do mapa

btn.addEventListener("click", getLocation);

function getLocation() {
    if (navigator.geolocation) {
        resultado.innerHTML = "Processando...";
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        resultado.innerHTML = "Geolocalização não é suportada por este navegador.";
    }
}

// Função de SUCESSO (modificada para o Leaflet)
function showPosition(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    
    resultado.innerHTML = `Localização encontrada!`;
    mapElement.style.display = 'block'; // Mostra o elemento do mapa

    // Coordenadas
    const coords = [latitude, longitude];

    // Se o mapa ainda não foi inicializado, inicializa
    if (!map) {
        // Inicializa o mapa na div 'map' e centraliza nas coordenadas com zoom 13
        map = L.map('map').setView(coords, 13);

        // Adiciona a camada de "azulejos" (o mapa visual) do OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
    } else {
        // Se o mapa já existe, apenas o move para as novas coordenadas
        map.setView(coords, 13);
    }

    // Adiciona um marcador (alfinete) na localização
    L.marker(coords).addTo(map)
        .bindPopup('Você está aqui!') // Mensagem ao clicar no marcador
        .openPopup(); // Abre a mensagem
}

// Função de ERRO (exatamente a mesma de antes)
function showError(error) {
    mapElement.style.display = 'none'; // Esconde o mapa em caso de erro
    switch(error.code) {
        case error.PERMISSION_DENIED:
            resultado.innerHTML = "Usuário negou a solicitação de Geolocalização.";
            break;
        case error.POSITION_UNAVAILABLE:
            resultado.innerHTML = "Informações de localização não estão disponíveis.";
            break;
        case error.TIMEOUT:
            resultado.innerHTML = "A solicitação para obter a localização expirou.";
            break;
        case error.UNKNOWN_ERROR:
            resultado.innerHTML = "Ocorreu um erro desconhecido.";
            break;
    }
}