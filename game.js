document.addEventListener('DOMContentLoaded', function() {
    const questionEl = document.getElementById('question');
    const answerInput = document.getElementById('answer-input');
    const submitBtn = document.getElementById('submit-btn');
    const feedbackEl = document.getElementById('feedback');
    const correctCountEl = document.getElementById('correct-count');
    const restartBtn = document.getElementById('restart-btn');

    let correctCount = 0;
    let currentQuestion = {};

    function generateQuestion() {
        const operations = ['+', '-', '*', '/'];
        const operation = operations[Math.floor(Math.random() * operations.length)];
        let num1, num2;

        switch (operation) {
            case '+':
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
                break;
            case '-':
                num1 = Math.floor(Math.random() * 20) + 10;
                num2 = Math.floor(Math.random() * 10) + 1;
                break;
            case '*':
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                break;
            case '/':
                num2 = Math.floor(Math.random() * 9) + 1;
                num1 = num2 * (Math.floor(Math.random() * 10) + 1);
                break;
        }

        currentQuestion = {
            num1,
            num2,
            operation,
            answer: eval(`${num1} ${operation} ${num2}`)
        };

        questionEl.textContent = `What is ${num1} ${operation} ${num2}?`;
    }

    function checkAnswer() {
        const userAnswer = parseFloat(answerInput.value);
        if (userAnswer === currentQuestion.answer) {
            correctCount++;
            correctCountEl.textContent = correctCount;
            feedbackEl.textContent = 'Correct!';
            feedbackEl.style.color = 'green';
            if (correctCount >= 5) {
                feedbackEl.textContent = 'Congratulations! You won!';
                submitBtn.style.display = 'none';
                restartBtn.style.display = 'block';
            } else {
                setTimeout(() => {
                    generateQuestion();
                    answerInput.value = '';
                    feedbackEl.textContent = '';
                }, 1000);
            }
        } else {
            feedbackEl.textContent = `Wrong! The correct answer is ${currentQuestion.answer}`;
            feedbackEl.style.color = 'red';
            setTimeout(() => {
                generateQuestion();
                answerInput.value = '';
                feedbackEl.textContent = '';
            }, 2000);
        }
    }

    submitBtn.addEventListener('click', checkAnswer);

    answerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    restartBtn.addEventListener('click', function() {
        correctCount = 0;
        correctCountEl.textContent = correctCount;
        submitBtn.style.display = 'block';
        restartBtn.style.display = 'none';
        feedbackEl.textContent = '';
        generateQuestion();
        answerInput.value = '';
    });

    generateQuestion();
});