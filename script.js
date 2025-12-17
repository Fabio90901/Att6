// Banco de dados de brinquedos
const brinquedosDatabase = [
    // Brinquedos para 2-4 anos
    { id: 1, nome: "Blocos de Montar Grandes", idadeMin: 2, idadeMax: 4, genero: "unisex", categoria: "Educativo", descricao: "Blocos grandes e coloridos para estimular a criatividade" },
    { id: 2, nome: "Carrinho de Bebê", idadeMin: 2, idadeMax: 4, genero: "feminino", categoria: "Bonecas", descricao: "Carrinho para bonecas com acessórios" },
    { id: 3, nome: "Carrinho de Controle Remoto", idadeMin: 2, idadeMax: 4, genero: "masculino", categoria: "Veículos", descricao: "Carrinho simples com controle remoto" },
    { id: 4, nome: "Quebra-Cabeça de Madeira", idadeMin: 2, idadeMax: 4, genero: "unisex", categoria: "Educativo", descricao: "Quebra-cabeça com peças grandes" },
    { id: 5, nome: "Boneca de Pano", idadeMin: 2, idadeMax: 4, genero: "feminino", categoria: "Bonecas", descricao: "Boneca macia e segura para crianças pequenas" },
    
    // Brinquedos para 5-7 anos
    { id: 6, nome: "Kit de Pintura", idadeMin: 5, idadeMax: 7, genero: "unisex", categoria: "Artes", descricao: "Tintas, pincéis e papel para pintura" },
    { id: 7, nome: "Casa de Bonecas", idadeMin: 5, idadeMax: 7, genero: "feminino", categoria: "Bonecas", descricao: "Casa com móveis para bonecas" },
    { id: 8, nome: "Carrinho de Corrida", idadeMin: 5, idadeMax: 7, genero: "masculino", categoria: "Veículos", descricao: "Carrinho de corrida com pista" },
    { id: 9, nome: "Jogo de Memória", idadeMin: 5, idadeMax: 7, genero: "unisex", categoria: "Educativo", descricao: "Jogo para desenvolver memória e concentração" },
    { id: 10, nome: "Kit de Maquiagem Infantil", idadeMin: 5, idadeMax: 7, genero: "feminino", categoria: "Fantasias", descricao: "Maquiagem hipoalergênica para crianças" },
    
    // Brinquedos para 8-10 anos
    { id: 11, nome: "Lego Básico", idadeMin: 8, idadeMax: 10, genero: "unisex", categoria: "Construção", descricao: "Kit de construção com peças variadas" },
    { id: 12, nome: "Kit de Ciências", idadeMin: 8, idadeMax: 10, genero: "unisex", categoria: "Educativo", descricao: "Experimentos científicos básicos" },
    { id: 13, nome: "Bola de Futebol", idadeMin: 8, idadeMax: 10, genero: "masculino", categoria: "Esportes", descricao: "Bola oficial tamanho infantil" },
    { id: 14, nome: "Diário com Chave", idadeMin: 8, idadeMax: 10, genero: "feminino", categoria: "Educativo", descricao: "Diário pessoal com fechadura" },
    { id: 15, nome: "Skate Infantil", idadeMin: 8, idadeMax: 10, genero: "masculino", categoria: "Esportes", descricao: "Skate com medidas de segurança" },
    
    // Brinquedos para 11-14 anos
    { id: 16, nome: "Kit de Robótica", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Tecnologia", descricao: "Kit básico para montar robôs simples" },
    { id: 17, nome: "Jogo de Tabuleiro Estratégico", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Jogos", descricao: "Jogo de estratégia para múltiplos jogadores" },
    { id: 18, nome: "Kit de Costura", idadeMin: 11, idadeMax: 14, genero: "feminino", categoria: "Artes", descricao: "Kit básico para aprender costura" },
    { id: 19, nome: "Drone Básico", idadeMin: 11, idadeMax: 14, genero: "masculino", categoria: "Tecnologia", descricao: "Drone com câmera e controle remoto" },
    { id: 20, nome: "Violão Infantil", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Música", descricao: "Violão de tamanho reduzido para adolescentes" },
    { id: 21, nome: "Mochila com Estampa Geek", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Acessórios", descricao: "Mochila com estampas de filmes e séries" },
    { id: 22, nome: "Kit de Maquiagem Avançado", idadeMin: 11, idadeMax: 14, genero: "feminino", categoria: "Beleza", descricao: "Kit com produtos de qualidade para adolescentes" },
    { id: 23, nome: "Bicicleta Mountain Bike", idadeMin: 11, idadeMax: 14, genero: "masculino", categoria: "Esportes", descricao: "Bicicleta para trilhas leves" },
    { id: 24, nome: "Tablet Educativo", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Tecnologia", descricao: "Tablet com aplicativos educativos" },
    { id: 25, nome: "Kit de Magic: The Gathering", idadeMin: 11, idadeMax: 14, genero: "unisex", categoria: "Jogos", descricao: "Deck inicial do jogo de cartas colecionáveis" }
];

// Estado da aplicação
let sugestoesGeradas = 0;
const sugestoesHoje = localStorage.getItem('sugestoesHoje') ? parseInt(localStorage.getItem('sugestoesHoje')) : 0;

// Elementos DOM
const idadeInput = document.getElementById('idade');
const idadeRange = document.getElementById('idadeRange');
const sugerirBtn = document.getElementById('sugerirBtn');
const sugerirListaBtn = document.getElementById('sugerirListaBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const totalBrinquedosSpan = document.getElementById('totalBrinquedos');
const sugestoesHojeSpan = document.getElementById('sugestoesHoje');
const repoLink = document.getElementById('repoLink');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Atualizar contadores
    totalBrinquedosSpan.textContent = brinquedosDatabase.length;
    sugestoesHojeSpan.textContent = sugestoesHoje;
    
    // Sincronizar inputs de idade
    idadeInput.addEventListener('input', function() {
        idadeRange.value = this.value;
    });
    
    idadeRange.addEventListener('input', function() {
        idadeInput.value = this.value;
    });
    
    // Configurar eventos dos botões
    sugerirBtn.addEventListener('click', sugerirBrinquedo);
    sugerirListaBtn.addEventListener('click', sugerirListaBrinquedos);
    
    // Configurar link do repositório
    repoLink.href = 'https://github.com/ds-alunos/doacao-brinquedos';
    
    // Mostrar mensagem inicial
    mostrarMensagemInicial();
});

// Função para filtrar brinquedos por idade e gênero
function filtrarBrinquedos(idade, genero) {
    return brinquedosDatabase.filter(brinquedo => {
        const idadeValida = idade >= brinquedo.idadeMin && idade <= brinquedo.idadeMax;
        const generoValido = brinquedo.genero === 'unisex' || brinquedo.genero === genero;
        return idadeValida && generoValido;
    });
}

// Função para sugerir um brinquedo aleatório
function sugerirBrinquedo() {
    const idade = parseInt(idadeInput.value);
    const genero = document.querySelector('input[name="sexo"]:checked').value;
    
    if (idade < 2 || idade > 14) {
        alert('Por favor, insira uma idade entre 2 e 14 anos.');
        return;
    }
    
    // Mostrar loading
    mostrarLoading();
    
    // Simular delay de rede
    setTimeout(() => {
        const brinquedosFiltrados = filtrarBrinquedos(idade, genero);
        
        if (brinquedosFiltrados.length === 0) {
            mostrarMensagemErro();
            return;
        }
        
        // Selecionar brinquedo aleatório
        const brinquedoAleatorio = brinquedosFiltrados[Math.floor(Math.random() * brinquedosFiltrados.length)];
        
        // Atualizar contadores
        sugestoesGeradas++;
        const novasSugestoesHoje = sugestoesHoje + 1;
        localStorage.setItem('sugestoesHoje', novasSugestoesHoje);
        sugestoesHojeSpan.textContent = novasSugestoesHoje;
        
        // Mostrar resultado
        mostrarResultado(brinquedoAleatorio);
    }, 800);
}

// Função para sugerir lista de brinquedos
function sugerirListaBrinquedos() {
    const idade = parseInt(idadeInput.value);
    const genero = document.querySelector('input[name="sexo"]:checked').value;
    
    if (idade < 2 || idade > 14) {
        alert('Por favor, insira uma idade entre 2 e 14 anos.');
        return;
    }
    
    // Mostrar loading
    mostrarLoading();
    
    // Simular delay de rede
    setTimeout(() => {
        const brinquedosFiltrados = filtrarBrinquedos(idade, genero);
        
        if (brinquedosFiltrados.length === 0) {
            mostrarMensagemErro();
            return;
        }
        
        // Selecionar 3 brinquedos aleatórios únicos
        const brinquedosSelecionados = [];
        const brinquedosDisponiveis = [...brinquedosFiltrados];
        
        for (let i = 0; i < 3 && brinquedosDisponiveis.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * brinquedosDisponiveis.length);
            brinquedosSelecionados.push(brinquedosDisponiveis[randomIndex]);
            brinquedosDisponiveis.splice(randomIndex, 1);
        }
        
        // Atualizar contadores
        sugestoesGeradas += brinquedosSelecionados.length;
        const novasSugestoesHoje = sugestoesHoje + brinquedosSelecionados.length;
        localStorage.setItem('sugestoesHoje', novasSugestoesHoje);
        sugestoesHojeSpan.textContent = novasSugestoesHoje;
        
        // Mostrar resultados
        mostrarListaResultados(brinquedosSelecionados);
    }, 1000);
}

// Função para mostrar estado de loading
function mostrarLoading() {
    resultsDiv.style.display = 'none';
    loadingDiv.style.display = 'block';
}

// Função para mostrar mensagem inicial
function mostrarMensagemInicial() {
    resultsDiv.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-search"></i>
            <p>Preencha os dados e clique em "Sugerir Brinquedo" para ver as sugestões</p>
        </div>
    `;
    resultsDiv.style.display = 'block';
    loadingDiv.style.display = 'none';
}

// Função para mostrar mensagem de erro
function mostrarMensagemErro() {
    resultsDiv.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Não encontramos brinquedos para os critérios selecionados. Tente alterar a idade ou o gênero.</p>
        </div>
    `;
    resultsDiv.style.display = 'block';
    loadingDiv.style.display = 'none';
}

// Função para mostrar um único resultado
function mostrarResultado(brinquedo) {
    const icon = getIconByCategory(brinquedo.categoria);
    
    resultsDiv.innerHTML = `
        <div class="toy-suggestion">
            <h3><i class="${icon}"></i> ${brinquedo.nome}</h3>
            <p>${brinquedo.descricao}</p>
            <div class="toy-meta">
                <span class="meta-item">
                    <i class="fas fa-calendar-alt"></i> ${brinquedo.idadeMin}-${brinquedo.idadeMax} anos
                </span>
                <span class="meta-item">
                    <i class="fas fa-${brinquedo.genero === 'feminino' ? 'female' : brinquedo.genero === 'masculino' ? 'male' : 'transgender-alt'}"></i> ${brinquedo.genero}
                </span>
                <span class="meta-item">
                    <i class="fas fa-tag"></i> ${brinquedo.categoria}
                </span>
            </div>
            <div class="toy-actions">
                <button class="btn-secondary" onclick="sugerirOutro()">
                    <i class="fas fa-redo"></i> Sugerir Outro
                </button>
            </div>
        </div>
    `;
    resultsDiv.style.display = 'block';
    loadingDiv.style.display = 'none';
}

// Função para mostrar lista de resultados
function mostrarListaResultados(brinquedos) {
    let html = '<div class="toy-list">';
    
    brinquedos.forEach(brinquedo => {
        const icon = getIconByCategory(brinquedo.categoria);
        
        html += `
            <div class="toy-card">
                <h4><i class="${icon}"></i> ${brinquedo.nome}</h4>
                <div class="category">${brinquedo.categoria}</div>
                <p>${brinquedo.descricao}</p>
                <div class="toy-meta">
                    <span class="meta-item">
                        <i class="fas fa-calendar-alt"></i> ${brinquedo.idadeMin}-${brinquedo.idadeMax} anos
                    </span>
                    <span class="meta-item">
                        <i class="fas fa-${brinquedo.genero === 'feminino' ? 'female' : brinquedo.genero === 'masculino' ? 'male' : 'transgender-alt'}"></i> ${brinquedo.genero}
                    </span>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
    loadingDiv.style.display = 'none';
}

// Função para sugerir outro brinquedo (chamada pelo botão)
function sugerirOutro() {
    sugerirBrinquedo();
}

// Função auxiliar para obter ícone por categoria
function getIconByCategory(categoria) {
    const icons = {
        'Educativo': 'fas fa-graduation-cap',
        'Bonecas': 'fas fa-child',
        'Veículos': 'fas fa-car',
        'Artes': 'fas fa-palette',
        'Fantasias': 'fas fa-mask',
        'Construção': 'fas fa-cube',
        'Esportes': 'fas fa-futbol',
        'Tecnologia': 'fas fa-laptop',
        'Jogos': 'fas fa-dice',
        'Música': 'fas fa-music',
        'Acessórios': 'fas fa-shopping-bag',
        'Beleza': 'fas fa-spa'
    };
    
    return icons[categoria] || 'fas fa-gamepad';
}

// Adicionar alguns eventos extras para melhor UX
document.querySelectorAll('.radio-option').forEach(option => {
    option.addEventListener('click', function() {
        // Remover seleção anterior
        document.querySelectorAll('.radio-option').forEach(opt => {
            opt.style.borderColor = '#ddd';
        });
        
        // Adicionar seleção atual
        this.style.borderColor = 'var(--primary-color)';
    });
});

// Inicializar com primeira opção selecionada
document.querySelector('.radio-option').style.borderColor = 'var(--primary-color)';