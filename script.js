let numSquares = 6;
let colors = [];
let pickedColor;
let squares = document.querySelectorAll('.square');
let colorDisplay = document.getElementById('colorDisplay');
let messageDisplay = document.querySelector('#message');
let header = document.querySelector('.header');
let resetButton = document.getElementById("reset");
let modeButtons = document.querySelectorAll(".mode");


function init() {
    setupButtons();
    setupSquares();
    reset();
}

// Pour rejouer ou changer de couleur
resetButton.addEventListener("click", reset);

// Selectionne le mode Easy ou hard et affiche le nombres de carrés en conséquences
function setupButtons() {
    for (let i = 0; i < modeButtons.length; i++) {
        modeButtons[i].addEventListener('click', function() {
            modeButtons[0].classList.remove("selected");
            modeButtons[1].classList.remove("selected");
            this.classList.add("selected");
            this.innerHTML === "EASY" ? numSquares = 3: numSquares = 6;
            reset();
        });
    }
}

// Compare le carré cliqué à la couleur a deviner et affiche la couleur si trouvé , sinon efface le carré cliqué
function setupSquares() {
    for (let i = 0; i < squares.length; i++) {
        squares[i].addEventListener("click", function() {
            //saisir la couleur du carré cliqué
            var clickedColor = this.style.backgroundColor;
            // comparer la couleur a pickedColor 
            if (clickedColor === pickedColor) {          
                changeColors(pickedColor);
                messageWin();
                header.style.backgroundColor = clickedColor;
                resetButton.innerHTML = "PlAY AGAIN?";
            } else {
                this.style.backgroundColor = "#232323";            
                messageLoose();
            }
        });
    }
}

// Sélectionne tous les carrés et y affiche la couleur à deviner en cas de victoire
function changeColors(color) {
    // boucle sur tous les courrés
    for (let i = 0; i < squares.length; i++) {
        // Changer chaque couleur pour correspondre à la couleur donnée   
        squares[i].style.backgroundColor = color;
    }
}

// Couleur à deviner , selectionne une couleur parmi les couleur aléatoire définis 
function pickColor() {
   let random = Math.floor(Math.random() * colors.length);
    return colors[random];
}

// Créé un tableau colors = à numSquares (num), puis injecte les couleurs rgb de randomColor
function generateRandomColors(num) {
    // Faire un tableau
    var arr = [];
    // ajouter couleur aléatoire dans le tableau
    for (let i = 0; i < num; i++) {
       arr.push(randomColor())    
    }
    // retourner le tableau
    return arr;
}

// créations des couleurs aléatoires
function randomColor() {
    // couleur rouge de 0 - 255
    var r = Math.floor(Math.random() * 256);
    // couleur vert de 0 - 255
    var g = Math.floor(Math.random() * 256);
    // couleur bleu de 0 - 255
    var b =Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

// affiche le message en cas de victoire
function messageWin() {
    setTimeout(() => {
        messageDisplay.innerHTML = "<u>Correct !</u>";
        messageDisplay.style.opacity = "1";
    }, 300); 
    setTimeout(() => {
        messageDisplay.style.opacity = "0";
    }, 900);
    setTimeout(() => {
        messageDisplay.style.opacity = "1";
    }, 1200); 
}

// affiche le message en cas de défaite
function messageLoose() {
    setTimeout(() => {
        messageDisplay.innerHTML = "<u>Try Again !</u>";
        messageDisplay.style.opacity = "1";
    }, 200); 
    setTimeout(() => {
        messageDisplay.style.opacity = "0";
    }, 1000);
}

// réinisialise l'affichage de base du jeu , affiche les carrés avec les couleurs aléatoires définis selon la taille de numSquares
function reset() {
    colors = generateRandomColors(numSquares);
    pickedColor = pickColor();
    colorDisplay.innerHTML = pickedColor;
    for (let i = 0; i < squares.length; i++) {
        if (colors[i]) {
            squares[i].style.display = "block";
            squares[i].style.backgroundColor = colors[i];
        } else {
            squares[i].style.display = "none";
        }
    }
    header.style.backgroundColor = '';
    messageDisplay.innerHTML = '';
    resetButton.innerHTML = "NEW COLORS";
}


init();