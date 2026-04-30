document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalAgendamento');
    const btnAbrirModal = document.querySelectorAll('.abrir-modal-agendamento');
    const btnFecharModal = document.querySelectorAll('.fechar-modal-agendamento');
    const formAgendamento = document.getElementById('formAgendamento');

    // Abre o modal quando clicar nos botões que tem a classe
    btnAbrirModal.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('show');
        });
    });

    // Fecha o modal ao clicar no X ou no Cancelar
    btnFecharModal.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.remove('show');
        });
    });

    // Fecha o modal clicando fora dele
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Ação ao Salvar o Formulário
    if (formAgendamento) {
        formAgendamento.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulação de salvamento
            alert('Agendamento salvo com sucesso!');
            formAgendamento.reset();
            modal.classList.remove('show');
        });
    }
});
