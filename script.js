// script.js - Gerador de Tabuada Interativo

document.addEventListener('DOMContentLoaded', () => {

    const input = document.getElementById('numero');
    const gerarBtn = document.getElementById('gerar');
    const limparBtn = document.getElementById('limpar');
    const resultado = document.getElementById('resultado');

    // Valida se o número é inteiro entre 1 e 100
    function validaNumero(n) {
        const num = Number(n);
        return Number.isInteger(num) && num >= 1 && num <= 100;
    }

    // Gera a tabuada
    function gerarTabuada(n) {
        resultado.innerHTML = '';
        const num = Number(n);

        for (let i = 1; i <= 100; i++) {
            const line = document.createElement('div');
            line.className = 'line';
            line.textContent = `${num} x ${i} = ${num * i}`;
            resultado.appendChild(line);
        }
    }

    // Botão Gerar
    gerarBtn.addEventListener('click', () => {
        const val = input.value.trim();

        if (!val || !validaNumero(val)) {
            resultado.innerHTML = `
                <div class="error">Por favor, insira um número inteiro entre 1 e 100.</div>
            `;
            return;
        }

        gerarTabuada(val);
    });

    // Permitir gerar com ENTER
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') gerarBtn.click();
    });

    // Botão Limpar
    limparBtn.addEventListener('click', () => {
        input.value = '';
        resultado.innerHTML = '';
        input.focus();
    });

});