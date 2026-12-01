function atualizarRelogio() {
    const agora = new Date();

    // Formata o horário (HH:MM:SS)
    const horarioFormatado = agora.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    // Formata a data (ex: terça-feira, 1 de dezembro de 2026)
    const dataFormatada = agora.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // Insere os valores no HTML
    document.getElementById('horario').textContent = horarioFormatado;
    document.getElementById('data').textContent = dataFormatada;
}

// Chama a função imediatamente para não esperar 1 segundo ao abrir a página
atualizarRelogio();

// Atualiza a cada 1000 milissegundos (1 segundo)
setInterval(atualizarRelogio, 1000);
