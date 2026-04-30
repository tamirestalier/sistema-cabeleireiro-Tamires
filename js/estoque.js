document.addEventListener('DOMContentLoaded', () => {
    // 1. DADOS SIMULADOS DE ESTOQUE
    let produtos = [
        { id: 1, nome: 'Tinta Wella 6.0', categoria: 'Química', quantidade: 5 },
        { id: 2, nome: 'Pó Descolorante Schwarzkopf', categoria: 'Química', quantidade: 2 },
        { id: 3, nome: 'Shampoo L\'Oréal 1L', categoria: 'Lavatório', quantidade: 1 },
        { id: 4, nome: 'Luvas Descartáveis (Caixa)', categoria: 'Descartáveis', quantidade: 10 },
        { id: 5, nome: 'Máscara Hidratação Kérastase', categoria: 'Revenda', quantidade: 0 }
    ];

    const tabela = document.getElementById('estoqueLista');

    // Função para definir o status baseado na quantidade
    function getStatus(qtd) {
        if (qtd <= 0) return { texto: 'Esgotado', classe: 'status-esgotado' };
        if (qtd <= 2) return { texto: 'Acabando', classe: 'status-baixo' };
        return { texto: 'Em dia', classe: 'status-ok' };
    }

    // 2. RENDERIZAR TABELA
    function renderTabela() {
        tabela.innerHTML = '';
        produtos.forEach(prod => {
            const status = getStatus(prod.quantidade);
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${prod.nome}</strong></td>
                <td>${prod.categoria}</td>
                <td style="font-size:1.1rem; font-weight:bold;">${prod.quantidade}</td>
                <td><span class="status-badge ${status.classe}">${status.texto}</span></td>
                <td>
                    ${prod.quantidade > 0 ? `<button class="btn-baixa" onclick="darBaixa(${prod.id})">Dar Baixa (-1)</button>` : '<span style="color:#aaa; font-size:0.85rem;">Sem estoque</span>'}
                </td>
            `;
            tabela.appendChild(tr);
        });
    }

    // Função para dar baixa global (acessível pelo onclick)
    window.darBaixa = function(id) {
        const prod = produtos.find(p => p.id === id);
        if (prod && prod.quantidade > 0) {
            prod.quantidade -= 1;
            renderTabela();
        }
    };

    renderTabela();

    // 3. LÓGICA DO MODAL
    const modal = document.getElementById('modalEstoque');
    const btnAbrirModal = document.querySelectorAll('.abrir-modal-estoque');
    const btnFecharModal = document.querySelectorAll('.fechar-modal-estoque');
    const formEstoque = document.getElementById('formEstoque');

    btnAbrirModal.forEach(btn => btn.addEventListener('click', () => modal.classList.add('show')));
    btnFecharModal.forEach(btn => btn.addEventListener('click', () => modal.classList.remove('show')));

    formEstoque.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('nomeProduto').value;
        const categoria = document.getElementById('categoriaProduto').value;
        const quantidade = parseInt(document.getElementById('quantidadeProduto').value);

        produtos.push({
            id: Date.now(),
            nome: nome,
            categoria: categoria,
            quantidade: quantidade
        });

        alert('Produto cadastrado com sucesso!');
        formEstoque.reset();
        modal.classList.remove('show');
        renderTabela();
    });
});
