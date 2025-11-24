$(document).ready(function() {
    const wordDictionary = [
        { word: "apple", translation: "яблуко" },
        { word: "book", translation: "книга" },
        { word: "computer", translation: "комп'ютер" },
        { word: "house", translation: "будинок" },
        { word: "water", translation: "вода" },
        { word: "friend", translation: "друг" },
        { word: "school", translation: "школа" },
        { word: "city", translation: "місто" },
        { word: "time", translation: "час" },
        { word: "language", translation: "мова" },
        { word: "music", translation: "музика" },
        { word: "sun", translation: "сонце" },
        { word: "moon", translation: "місяць" },
        { word: "tree", translation: "дерево" },
        { word: "flower", translation: "квітка" }
    ];
    
    let currentWords = [];
    let currentIndex = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let isCardFlipped = false;
    
    const $wordToTranslate = $("#word-to-translate");
    const $correctTranslation = $("#correct-translation");
    const $translationInput = $("#translation-input");
    const $feedback = $("#feedback");
    const $currentStep = $("#current-step");
    const $correctCount = $("#correct-count");
    const $incorrectCount = $("#incorrect-count");
    const $nextBtn = $("#next-btn");
    const $restartBtn = $("#restart-btn");
    const $card = $(".card");
    const $resultsModal = $("#results-modal");
    const $finalCorrect = $("#final-correct");
    const $totalWords = $("#total-words");
    const $knowledgeLevel = $("#knowledge-level");
    const $progressBar = $("#progress-bar");
    const $closeModal = $("#close-modal");
    
    function initGame() {
        currentWords = [...wordDictionary]
            .sort(() => 0.5 - Math.random())
            .slice(0, 10);
        
        currentIndex = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        isCardFlipped = false;
        
        updateStats();
        showCurrentWord();
        $translationInput.val("");
        $feedback.removeClass("correct incorrect").text("");
        $card.removeClass("flipped");
        $translationInput.prop("disabled", false);
    }
    
    function showCurrentWord() {
        $wordToTranslate.text(currentWords[currentIndex].word);
        $correctTranslation.text(currentWords[currentIndex].translation);
        $currentStep.text(`${currentIndex + 1}/${currentWords.length}`);
    }
    
    function updateStats() {
        $correctCount.text(correctAnswers);
        $incorrectCount.text(incorrectAnswers);
    }
    
    function checkAnswer() {
        if (isCardFlipped) return;
        
        const userTranslation = $translationInput.val().trim().toLowerCase();
        const correctTranslation = currentWords[currentIndex].translation.toLowerCase();
        
        if (userTranslation === correctTranslation) {
            $feedback.text("Правильно!").removeClass("incorrect").addClass("correct");
            correctAnswers++;
        } else {
            $feedback.text(`Неправильно. Правильна відповідь: ${correctTranslation}`).removeClass("correct").addClass("incorrect");
            incorrectAnswers++;
        }
        
        updateStats();
        isCardFlipped = true;
        $card.addClass("flipped");
        $translationInput.prop("disabled", true);
    }
    
    function nextWord() {
        if (!isCardFlipped) {
            checkAnswer();
            return;
        }
        
        currentIndex++;
        
        if (currentIndex < currentWords.length) {
            showCurrentWord();
            $translationInput.val("");
            $feedback.removeClass("correct incorrect").text("");
            $card.removeClass("flipped");
            $translationInput.prop("disabled", false);
            isCardFlipped = false;
        } else {
            showResults();
        }
    }
    
    function showResults() {
        const percentage = (correctAnswers / currentWords.length) * 100;
        $finalCorrect.text(correctAnswers);
        $totalWords.text(currentWords.length);
        $progressBar.css("width", `${percentage}%`);
        
        let knowledgeLevel;
        if (percentage >= 90) {
            knowledgeLevel = "Експерт";
        } else if (percentage >= 70) {
            knowledgeLevel = "Просунутий";
        } else if (percentage >= 50) {
            knowledgeLevel = "Середній";
        } else if (percentage >= 30) {
            knowledgeLevel = "Початківець";
        } else {
            knowledgeLevel = "Новачок";
        }
        
        $knowledgeLevel.text(knowledgeLevel);
        $resultsModal.fadeIn(300);
    }
    
    $card.on("click", function() {
        if (!isCardFlipped) {
            checkAnswer();
        }
    });
    
    $translationInput.on("keypress", function(e) {
        if (e.which === 13) {
            checkAnswer();
        }
    });
    
    $nextBtn.on("click", nextWord);
    
    $restartBtn.on("click", initGame);
    
    $closeModal.on("click", function() {
        $resultsModal.fadeOut(300);
        initGame();
    });
    
    initGame();
});