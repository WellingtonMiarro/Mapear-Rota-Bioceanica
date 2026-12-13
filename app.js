// ===== Configuração Global =====
let map;
let markers = [];
let routeLine;
const allPoints = [];

// ===== Dados da Rota Bioceânica =====
const routeData = {
    cities: [
        {
            name: "Campo Grande",
            country: "Brasil",
            lat: -20.4697,
            lng: -54.6201,
            type: "cidade",
            info: {
                title: "Campo Grande, MS - Brasil",
                description: "Ponto de partida da Rota Bioceânica no Brasil. Capital de Mato Grosso do Sul, importante centro logístico e econômico.",
                details: [
                    "População: ~900 mil habitantes",
                    "Hub logístico regional",
                    "Centro de distribuição do agronegócio",
                    "Infraestrutura: aeroporto, rodovias, ferrovias"
                ],
                economy: "Principal exportação: grãos, carne bovina, produtos manufaturados",
                environmental: "Próximo ao Pantanal e Cerrado"
            }
        },
        {
            name: "Porto Murtinho",
            country: "Brasil",
            lat: -21.6986,
            lng: -57.8817,
            type: "fronteira",
            info: {
                title: "Porto Murtinho, MS - Brasil",
                description: "Cidade fronteiriça estratégica onde a ponte conecta Brasil e Paraguai. Ponto de entrada/saída da Rota no território brasileiro.",
                details: [
                    "População: ~17 mil habitantes",
                    "Fronteira com Paraguai",
                    "Ponte sobre o Rio Paraguai",
                    "Porto fluvial importante"
                ],
                economy: "Comércio fronteiriço, logística, turismo",
                environmental: "Região do Pantanal - área de preservação"
            }
        },
        {
            name: "Carmelo Peralta",
            country: "Paraguai",
            lat: -21.6667,
            lng: -58.2667,
            type: "fronteira",
            info: {
                title: "Carmelo Peralta - Paraguai",
                description: "Primeira cidade paraguaia na rota. Ponto de entrada da Rota Bioceânica no Paraguai.",
                details: [
                    "Fronteira com Brasil",
                    "Porto fluvial no Rio Paraguai",
                    "Centro de comércio regional"
                ],
                economy: "Importação/exportação, agricultura",
                environmental: "Gran Chaco paraguaio"
            }
        },
        {
            name: "Mariscal Estigarribia",
            country: "Paraguai",
            lat: -22.0333,
            lng: -60.6167,
            type: "logistica",
            info: {
                title: "Mariscal Estigarribia - Paraguai",
                description: "Base militar e centro logístico importante no Chaco paraguaio. Ponto estratégico para abastecimento.",
                details: [
                    "Base aérea militar",
                    "Centro logístico regional",
                    "Ponto de abastecimento"
                ],
                economy: "Serviços, logística militar e civil",
                environmental: "Região do Gran Chaco"
            }
        },
        {
            name: "Misión La Paz",
            country: "Argentina",
            lat: -22.4167,
            lng: -63.0167,
            type: "fronteira",
            info: {
                title: "Misión La Paz - Argentina",
                description: "Cidade fronteiriça argentina. Entrada da Rota Bioceânica no território argentino.",
                details: [
                    "Fronteira Paraguai-Argentina",
                    "Posto de controle alfandegário",
                    "População pequena mas estratégica"
                ],
                economy: "Comércio fronteiriço, agricultura",
                environmental: "Região do Chaco argentino"
            }
        },
        {
            name: "Salta",
            country: "Argentina",
            lat: -24.7859,
            lng: -65.4117,
            type: "cidade",
            info: {
                title: "Salta - Argentina",
                description: "Importante cidade argentina no noroeste. Centro cultural, turístico e comercial da região.",
                details: [
                    "População: ~620 mil habitantes",
                    "Capital da província de Salta",
                    "Centro turístico importante",
                    "Arquitetura colonial preservada"
                ],
                economy: "Turismo, agricultura, mineração, comércio",
                environmental: "Próximo aos Andes e vales"
            }
        },
        {
            name: "Jama",
            country: "Argentina/Chile",
            lat: -23.2500,
            lng: -67.0833,
            type: "fronteira",
            info: {
                title: "Passo de Jama - Argentina/Chile",
                description: "Passagem internacional através da Cordilheira dos Andes. Ponto mais alto e desafiador da rota.",
                details: [
                    "Altitude: 4.200 metros",
                    "Fronteira Argentina-Chile",
                    "Condições climáticas extremas",
                    "Posto de controle alfandegário"
                ],
                economy: "Comércio internacional, turismo",
                environmental: "Alta montanha - Cordilheira dos Andes"
            }
        },
        {
            name: "Calama",
            country: "Chile",
            lat: -22.4667,
            lng: -68.9333,
            type: "cidade",
            info: {
                title: "Calama - Chile",
                description: "Cidade mineradora importante no norte do Chile. Centro de abastecimento para a região.",
                details: [
                    "População: ~165 mil habitantes",
                    "Região mineradora (cobre)",
                    "Próximo ao Deserto de Atacama",
                    "Centro de serviços"
                ],
                economy: "Mineração de cobre, serviços, comércio",
                environmental: "Deserto de Atacama - clima árido"
            }
        },
        {
            name: "Antofagasta",
            country: "Chile",
            lat: -23.6500,
            lng: -70.4000,
            type: "porto",
            info: {
                title: "Antofagasta - Chile",
                description: "Principal porto de destino da Rota Bioceânica no Oceano Pacífico. Hub portuário estratégico.",
                details: [
                    "População: ~360 mil habitantes",
                    "Porto internacional importante",
                    "Capacidade: milhões de toneladas/ano",
                    "Conexão com mercados asiáticos"
                ],
                economy: "Porto, mineração, exportação, pesca",
                environmental: "Costa do Pacífico"
            }
        },
        {
            name: "Iquique",
            country: "Chile",
            lat: -20.2133,
            lng: -70.1522,
            type: "porto",
            info: {
                title: "Iquique - Chile",
                description: "Porto alternativo no norte do Chile. Zona franca e centro comercial importante.",
                details: [
                    "População: ~190 mil habitantes",
                    "Zona franca (ZOFRI)",
                    "Porto de águas profundas",
                    "Centro turístico"
                ],
                economy: "Porto, zona franca, turismo, pesca",
                environmental: "Região costeira do Pacífico"
            }
        }
    ],
    
    environmentalPoints: [
        {
            name: "Pantanal Sul-Mato-Grossense",
            lat: -20.5,
            lng: -56.5,
            type: "ambiental",
            info: {
                title: "Pantanal - Patrimônio Natural",
                description: "A maior planície alagável do mundo. Área de extrema importância ambiental atravessada pela rota.",
                details: [
                    "Área: 150 mil km²",
                    "UNESCO: Patrimônio Natural Mundial",
                    "Biodiversidade: milhares de espécies",
                    "Bioma único e frágil"
                ],
                impact: "A rota requer monitoramento constante para preservação",
                measures: "Estudos de impacto, áreas protegidas, corredores ecológicos"
            }
        },
        {
            name: "Gran Chaco",
            lat: -22.0,
            lng: -61.0,
            type: "ambiental",
            info: {
                title: "Gran Chaco - Floresta Seca",
                description: "Segunda maior região de floresta da América do Sul. Ecossistema único com fauna e flora adaptadas.",
                details: [
                    "Área: 1 milhão km²",
                    "Floresta seca e savanas",
                    "Biodiversidade única",
                    "Povos indígenas tradicionais"
                ],
                impact: "Desmatamento e mudanças no uso do solo",
                measures: "Reflorestamento, áreas de preservação permanente"
            }
        },
        {
            name: "Cordilheira dos Andes",
            lat: -23.5,
            lng: -67.5,
            type: "ambiental",
            info: {
                title: "Cordilheira dos Andes - Desafio Natural",
                description: "Maior cadeia montanhosa das Américas. Representa o maior desafio técnico e ambiental da rota.",
                details: [
                    "Altitude máxima na rota: 4.700m",
                    "Condições climáticas extremas",
                    "Ecossistema de altitude único",
                    "Geleiras e nascentes"
                ],
                impact: "Desafios de engenharia e preservação",
                measures: "Túneis, contenções, monitoramento ambiental"
            }
        }
    ]
};

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', function() {
    // Simular carregamento
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        initializeApp();
    }, 1500);
});

function initializeApp() {
    initializeMap();
    setupNavigation();
    setupMapControls();
    setupFAQ();
    setupMobileMenu();
}

// ===== Configuração do Mapa =====
function initializeMap() {
    // Inicializar mapa centrado na América do Sul
    map = L.map('map', {
        center: [-22.5, -62],
        zoom: 5,
        minZoom: 4,
        maxZoom: 18,
        zoomControl: true
    });

    // Adicionar camada de mapa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
    }).addTo(map);

    // Adicionar marcadores
    addMarkers();
    
    // Desenhar rota
    drawRoute();
    
    // Atualizar contador de cidades
    updateCityCount();
}

function addMarkers() {
    const iconConfig = {
        cidade: { icon: 'city', color: '#2563eb' },
        porto: { icon: 'ship', color: '#10b981' },
        fronteira: { icon: 'flag', color: '#f59e0b' },
        logistica: { icon: 'warehouse', color: '#8b5cf6' },
        ambiental: { icon: 'leaf', color: '#22c55e' }
    };

    // Adicionar marcadores de cidades
    routeData.cities.forEach(city => {
        const config = iconConfig[city.type];
        const icon = L.divIcon({
            html: `<div class="custom-marker" style="background-color: ${config.color}">
                      <i class="fas fa-${config.icon}"></i>
                   </div>`,
            className: 'custom-marker-wrapper',
            iconSize: [40, 40]
        });

        const marker = L.marker([city.lat, city.lng], { icon: icon })
            .addTo(map)
            .on('click', () => showInfo(city));

        markers.push({ marker, type: city.type, data: city });
        allPoints.push([city.lat, city.lng]);
    });

    // Adicionar marcadores ambientais
    routeData.environmentalPoints.forEach(point => {
        const config = iconConfig[point.type];
        const icon = L.divIcon({
            html: `<div class="custom-marker" style="background-color: ${config.color}">
                      <i class="fas fa-${config.icon}"></i>
                   </div>`,
            className: 'custom-marker-wrapper',
            iconSize: [40, 40]
        });

        const marker = L.marker([point.lat, point.lng], { icon: icon })
            .addTo(map)
            .on('click', () => showEnvironmentalInfo(point));

        markers.push({ marker, type: point.type, data: point });
    });

    // Adicionar estilos CSS para marcadores customizados
    if (!document.getElementById('marker-styles')) {
        const style = document.createElement('style');
        style.id = 'marker-styles';
        style.textContent = `
            .custom-marker-wrapper {
                background: transparent !important;
                border: none !important;
            }
            .custom-marker {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 18px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.2);
                transition: all 0.3s;
                cursor: pointer;
            }
            .custom-marker:hover {
                transform: scale(1.2);
                box-shadow: 0 6px 12px rgba(0,0,0,0.3);
            }
        `;
        document.head.appendChild(style);
    }
}

function drawRoute() {
    const routePoints = [
        [-20.4697, -54.6201], // Campo Grande
        [-21.6986, -57.8817], // Porto Murtinho
        [-21.6667, -58.2667], // Carmelo Peralta
        [-22.0333, -60.6167], // Mariscal Estigarribia
        [-22.4167, -63.0167], // Misión La Paz
        [-24.7859, -65.4117], // Salta
        [-23.2500, -67.0833], // Jama
        [-22.4667, -68.9333], // Calama
        [-23.6500, -70.4000]  // Antofagasta
    ];

    routeLine = L.polyline(routePoints, {
        color: '#2563eb',
        weight: 4,
        opacity: 0.7,
        smoothFactor: 1
    }).addTo(map);

    // Adicionar animação à linha
    let offset = 0;
    setInterval(() => {
        offset += 10;
        routeLine.setStyle({
            dashArray: `10, ${offset}`,
            dashOffset: offset
        });
    }, 100);
}

function showInfo(city) {
    const info = city.info;
    const content = `
        <h2><i class="fas fa-map-marker-alt"></i> ${info.title}</h2>
        <p><strong>${info.description}</strong></p>
        <h3>Informações</h3>
        <ul>
            ${info.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
        <h3>Economia</h3>
        <p>${info.economy}</p>
        <h3>Contexto Ambiental</h3>
        <p>${info.environmental}</p>
        <div style="margin-top: 1rem;">
            <span class="info-badge">${city.type.toUpperCase()}</span>
            <span class="info-badge">${city.country}</span>
        </div>
    `;
    
    document.getElementById('infoPanelContent').innerHTML = content;
    map.setView([city.lat, city.lng], 10);
}

function showEnvironmentalInfo(point) {
    const info = point.info;
    const content = `
        <h2><i class="fas fa-leaf"></i> ${info.title}</h2>
        <p><strong>${info.description}</strong></p>
        <h3>Características</h3>
        <ul>
            ${info.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
        <h3>Impacto da Rota</h3>
        <p>${info.impact}</p>
        <h3>Medidas de Preservação</h3>
        <p>${info.measures}</p>
        <div style="margin-top: 1rem;">
            <span class="info-badge" style="background: #22c55e;">ÁREA AMBIENTAL</span>
        </div>
    `;
    
    document.getElementById('infoPanelContent').innerHTML = content;
    map.setView([point.lat, point.lng], 7);
}

function updateCityCount() {
    const count = routeData.cities.length;
    document.getElementById('cityCount').textContent = count;
}

// ===== Navegação =====
function setupNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSection = btn.dataset.section;
            
            // Atualizar botões ativos
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Mostrar seção correspondente
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${targetSection}-section`) {
                    section.classList.add('active');
                }
            });
            
            // Fechar menu mobile se estiver aberto
            document.querySelector('.main-nav').classList.remove('active');
            
            // Recalcular tamanho do mapa se for a seção do mapa
            if (targetSection === 'mapa') {
                setTimeout(() => map.invalidateSize(), 100);
            }
        });
    });
}

// ===== Controles do Mapa =====
function setupMapControls() {
    // Botão de localização
    document.getElementById('locateBtn').addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    map.setView([lat, lng], 12);
                    
                    L.marker([lat, lng])
                        .addTo(map)
                        .bindPopup('Você está aqui!')
                        .openPopup();
                },
                (error) => {
                    alert('Não foi possível obter sua localização.');
                }
            );
        } else {
            alert('Geolocalização não é suportada pelo seu navegador.');
        }
    });

    // Botão de rota completa
    document.getElementById('fullRouteBtn').addEventListener('click', () => {
        if (routeLine) {
            map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
        }
    });

    // Botão de filtros
    const filterBtn = document.getElementById('filterBtn');
    const filterPanel = document.getElementById('filterPanel');
    
    filterBtn.addEventListener('click', () => {
        filterPanel.classList.toggle('active');
    });

    // Checkboxes de filtro
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            filterMarkers();
        });
    });

    // Fechar painel de info
    document.getElementById('closeInfoPanel').addEventListener('click', () => {
        document.getElementById('infoPanelContent').innerHTML = `
            <h2>Bem-vindo ao Mapa da Rota Bioceânica!</h2>
            <p>Clique nos marcadores para explorar pontos estratégicos ao longo da rota.</p>
        `;
    });
}

function filterMarkers() {
    const activeFilters = Array.from(document.querySelectorAll('.filter-checkbox:checked'))
        .map(cb => cb.value);

    markers.forEach(({ marker, type }) => {
        if (activeFilters.includes(type)) {
            marker.addTo(map);
        } else {
            map.removeLayer(marker);
        }
    });
}

// ===== FAQ =====
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle item atual
            item.classList.toggle('active');
        });
    });
}

// ===== Menu Mobile =====
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.querySelector('.main-nav');
    
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// ===== Funções Auxiliares =====
function formatDistance(km) {
    return `${km.toLocaleString('pt-BR')} km`;
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// ===== Export para uso global =====
window.rotaBioceanica = {
    map,
    markers,
    routeData,
    showInfo,
    showEnvironmentalInfo
};

console.log('🗺️ App Rota Bioceânica inicializado com sucesso!');