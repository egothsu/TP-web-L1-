
/* ------------- PARTIE CREER QUIZ ----------------- */

const divquestion = document.getElementById("divquestion");
const bquizz = document.getElementById("boutton_quiz");
const titreInput = document.getElementById("titreQuiz");
const affichageTitre = document.getElementById("affichageTitre");
const btnAjouterQuestion = document.getElementById("ajouterQuestion");

let quiz = {
    titre: "",
    questions: []
};

// ===== CREER QUIZ =====
bquizz.addEventListener("click", function () {
    if (titreInput.value.trim() === "") return;

    quiz.titre = titreInput.value;
    affichageTitre.textContent = "Quiz : " + quiz.titre;
});

// ===== AJOUT QUESTION =====
btnAjouterQuestion.addEventListener("click", function () {

    const bloc = document.createElement("div");
    bloc.classList.add("questionBloc");

    bloc.innerHTML = `
        <select class="typeQuestion">
            <option value="">Choisir type</option>
            <option value="ouverte">Question ouverte</option>
            <option value="fermee">Question fermée</option>
        </select>

        <div class="contenuQuestion"></div>
        <hr>
    `;

    divquestion.appendChild(bloc);

    const select = bloc.querySelector(".typeQuestion");
    const contenu = bloc.querySelector(".contenuQuestion");

    select.addEventListener("change", function () {

        contenu.innerHTML = "";

        // ===== QUESTION OUVERTE =====
        if (select.value === "ouverte") {
            contenu.innerHTML = `
                <input type="text" placeholder="Question">
                <div class="listeReponses"></div>
                <button class="btnPlus">+</button>
            `;

            const btnPlus = contenu.querySelector(".btnPlus");
            const liste = contenu.querySelector(".listeReponses");

            btnPlus.addEventListener("click", function () {
                ajouterReponse(liste);
            });
        }

        // ===== QUESTION FERMEE =====
        if (select.value === "fermee") {
            contenu.innerHTML = `
                <input type="text" placeholder="Question">
                <label><input type="radio" name="vf${Date.now()}"> Vrai</label>
                <label><input type="radio" name="vf${Date.now()}"> Faux</label>
            `;
        }
    });
});

// ===== AJOUT REPONSE =====
function ajouterReponse(liste) {

    const div = document.createElement("div");

    div.innerHTML = `
        <input type="text" placeholder="Réponse">
        <button class="btnMoins">-</button>
    `;

    const btnMoins = div.querySelector(".btnMoins");

    btnMoins.addEventListener("click", function () {
        div.remove();
    });

    liste.appendChild(div);
}

/* ------------- PARTIE REJOINDRE QUIZ ----------------- */

const quiz_prévu = [
    {
        question: "La partie JS enregistrant les quizs de se site fonctionne t elle ?",
        Choix: ["Oui", "Non", "La réponse 2"],
        bonne_réponse: "Non",
    },
    {
        question: "En C, comment formuler un 'et' dans une condition.",
        Choix: ["==", "&", "&&"],
        bonne_réponse: "&&",
    },
    {
        question: "Quel type utiliser pour stocker un nombre réel?",
        Choix: ["%x", "%s", "%f"],
        bonne_réponse: "%f",
    },
    {
        question: "Quelle abréviation ne faut-il surtout pas utiliser pour la Switch-Axe de Monster Hunter?",
        Choix: ["Swax", "SA", "Saxe"],
        bonne_réponse: "SA",
    },
];

let Question_actuelle = 0;
let score = 0;
let temps_restant = 30;
let chrono;

const question1 = document.getElementById("question");
const choixQ1 = document.getElementById("Choix");
const bouton_suivant = document.getElementById("suivant");
const résultat = document.getElementById("resultat");
const temps = document.getElementById("temps");
const redemarrer = document.getElementById("redémarrer");
const quizcontainer = document.getElementById("quiz");

function CommencerQuiz() {
    montrerQuestion();
    démarrerChrono();
    bouton_suivant.style.display = "none";
    résultat.classList.add("caché");
}

function montrerQuestion() {
    const q = quiz_prévu[Question_actuelle];
    question1.textContent = q.question;

    choixQ1.innerHTML = "";

    q.Choix.forEach((Choix) => {
        const btn = document.createElement("button");
        btn.textContent = Choix;
        btn.addEventListener("click", () => selectAnswer(btn, q.correct));
    });
}