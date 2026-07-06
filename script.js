function checkAnswer(isCorrect) {
    const f = document.getElementById('quiz-feedback');
    f.style.display = 'block';
    f.className = 'feedback ' + (isCorrect ? 'sucesso' : 'erro');
    f.innerHTML = isCorrect 
        ? '🌱 Resposta Correta! A rotação de culturas e o plantio direto evitam o desgaste do solo e ajudam a manter a água e os nutrientes na terra.' 
        : '❌ Tente novamente! Essa prática pode prejudicar o solo ou o meio ambiente. Pense em alternativas ecológicas.';
}