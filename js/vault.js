var heroName = localStorage.getItem("name");
var ability = localStorage.getItem("ability");
var personality = localStorage.getItem("personality");
var ability_count = 5;
var attempts = 1;
var gameCount = parseInt(localStorage.getItem("vault-gamecount")) || 0;
var magicMin = parseInt(localStorage.getItem("vault-min")) || null;
var magicMax = parseInt(localStorage.getItem("vault-max")) || null;
var vaultCombo = [0,0,0,0];

// Get the modal
var modal = document.getElementById("outputModal");

function numberGenerator(){
    return Math.floor(Math.random() * 10);
}

function isOdd(number){
    if(number % 2 == 0){
        return false;
    }else{
        return true;
    }
}

function isEven(number){
    if(number % 2 != 0){
        return false;
    }else{
        return true;
    }
}

function isPrime(num) {
  // Numbers less than or equal to 1 are not prime
  if (num <= 1) return false;
  
  // 2 is the only even prime number
  if (num === 2) return true;
  
  // Exclude all other even numbers
  if (num % 2 === 0) return false;

  // Check odd factors up to the square root of the number
  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

function updateStats() {
    document.getElementById("game-counter").innerText = gameCount + 1;
    document.getElementById("vault-gamecount").innerText = gameCount;
    document.getElementById("vault-min").innerText = magicMin !== null ? magicMin : "-";
    document.getElementById("vault-max").innerText = magicMax !== null ? magicMax : "-";
}

function updateOutput(msg){
    //document.getElementById("magic-output").innerText = msg;
    // Get the modal
    var modal = document.getElementById("outputModal");
    document.getElementById("vault-output").innerText = msg;
    modal.style.display = "block";
}

function updateCounters(correctNumber,correctPlace){
    document.getElementById('guess-numbers').innerText = correctNumber;
    document.getElementById('guess-placement').innerText = correctPlace;
}

function applyAbilityHint(ability) {
    var hintarea = document.getElementById("hint");
    var HTML = "";
    if(ability_count === 5){
        switch(ability){
            case "Fire":
                HTML = "<p>The flames are dancing around the forth number</p>"
                HTML += "<img class='ability' alt='Fire Emblem' src='/img/Fire.png'>"
                break;
            case "Water":
                HTML = "<p>The waves are crashing around the forth number</p>"
                HTML += "<img class='ability' alt='Water Emblem' src='/img/Water.png'>"
                break;
            case "Lightning":
                HTML = "<p>The lightning is striking around the forth number</p>"
                HTML += "<img class='ability' alt='Lightning Emblem' src='/img/Lightning.png'>"
                break;
            case "Nature":
                HTML = "<p>The nature is rustling around the forth number</p>"
                HTML += "<img class='ability' alt='Nature Emblem' src='/img/Nature.png'>"
                break;
            default:
                HTML = "<p>The clues are revealing the forth number</p>"
                HTML += "<img class='ability' alt='Default Emblem' src='/img/Default.png'>"
        }
    }else if(ability_count === 4){
        PRIME = isPrime(vaultCombo[3]) ? "Yes" : "No";
        switch(ability){
            case "Fire":
                HTML = "<p>do the flames reveal if the fourth number is a prime number?</p><strong class='text-centre'>" + PRIME + "</strong>";
                break;
            case "Water":
                HTML = "<p>do the waves reveal if the fourth number is a prime number?</p><strong class='text-centre'>" + PRIME + "</strong>";
                break;
            case "Lightning":
                HTML = "<p>does the lightning reveal if the fourth number is a prime number?</p><strong class='text-centre'>" + PRIME + "</strong>";
                break;
            case "Nature":
                HTML = "<p>does the nature reveal if the fourth number is a prime number?</p><strong class='text-centre'>" + PRIME + "</strong>";
                break;
            default:
                HTML = "<p>The forth number is a complete mystery...</p>"
                HTML += "<img class='ability' alt='Default Emblem' src='/img/Default.png'>"
        }
    }else if(ability_count === 3){
        isLargest= isLargest(vaultCombo[3],vaultCombo) ? "Yes" : "No";
        switch(ability){
            case "Fire":
                HTML = "<p>do the flames reveal if the fourth number is the largest?</p><strong class='text-centre'>" + isLargest + "</strong>";
                break;
            case "Water":
                HTML = "<p>do the waves reveal if the fourth number is the largest?</p><strong class='text-centre'>" + isLargest + "</strong>";
                break;
            case "Lightning":
                HTML = "<p>does the lightning reveal if the fourth number is the largest?</p><strong class='text-centre'>" + isLargest + "</strong>";
                break;
            case "Nature":
                HTML = "<p>does the nature reveal if the fourth number is the largest?</p><strong class='text-centre'>" + isLargest + "</strong>";
                break;
            default:
                HTML = "<p>The forth number is a complete mystery...</p>"
                HTML += "<img class='ability' alt='Default Emblem' src='/img/Default.png'>"
        }
    }
    else if(ability_count === 2){
        isSmallest= isSmallest(vaultCombo[3],vaultCombo) ? "Yes" : "No";
        switch(ability){
            case "Fire":
                HTML = "<p>do the flames reveal if the fourth number is the smallest?</p><strong class='text-centre'>" + isSmallest + "</strong>";
                break;
            case "Water":
                HTML = "<p>do the waves reveal if the fourth number is the smallest?</p><strong class='text-centre'>" + isSmallest + "</strong>";
                break;
            case "Lightning":
                HTML = "<p>does the lightning reveal if the fourth number is the smallest?</p><strong class='text-centre'>" + isSmallest + "</strong>";
                break;
            case "Nature":
                HTML = "<p>does the nature reveal if the fourth number is the smallest?</p><strong class='text-centre'>" + isSmallest + "</strong>";
                break;
            default:
                HTML = "<p>The forth number is a complete mystery...</p>"
                HTML += "<img class='ability' alt='Default Emblem' src='/img/Default.png'>"
        }
    }else if(ability_count === 1){
        switch(ability){
            case "Fire":
                HTML = "<p>The flames reveal the fourth number as:</p><strong class='text-centre'>" + vaultCombo[3] + "</strong>";
                break;
            case "Water":
                HTML = "<p>The waves reveal the fourth number as:</p><strong class='text-centre'>" + vaultCombo[3] + "</strong>";
                break;
            case "Lightning":
                HTML = "<p>The lightning reveal the fourth number as:</p><strong class='text-centre'>" + vaultCombo[3] + "</strong>";
                break;
            case "Nature":
                HTML = "<p>The nature reveal the fourth number as:</p><strong class='text-centre'>" + vaultCombo[3] + "</strong>";
                break;
            default:
                HTML = "<p>The forth number is a complete mystery...</p>"
                HTML += "<img class='ability' alt='Default Emblem' src='/img/Default.png'>"
        }
    }else{
        HTML = "<p>You tried to activate the ability</p><strong class='text-centre'>Nothing happened...</strong>"
    }
    hintarea.innerHTML += HTML;
}

function isLargest(num,array){
    for (let i = 0; i < array.length; i++) {
        if (num < array[i]) {
            return false;
        }
    }
    return true;      
}

function isSmallest(num,array){
    for (let i = 0; i < array.length; i++) {
        if (num > array[i]) {
            return false;
        }
    }
    return true;      
}

function checkGuess() {
    attempts++;
    document.getElementById('guess-counter').innerText = attempts;
    var correctNumber = 0;
    var correctPlace = 0;
    var  vaultTest = vaultCombo;

    var index = 0;
    var guessCode = [document.getElementById('input-number1').value,document.getElementById('input-number2').value,document.getElementById('input-number3').value,document.getElementById('input-number4').value];
    guessCode.forEach((value)=>{
        value = parseInt(value)
        if(vaultTest.includes(value)){
            correctNumber += 1
            if(vaultCombo[index] === value){
                correctPlace += 1
                vaultTest = vaultTest.filter(item => item !== value);
            }
        }
        index ++;
    });
    if(correctNumber > 0 ){
        if(correctPlace == 3){
            updateStats();
            document.getElementById("newgameModal").style.display = "block";
        }else if(correctPlace > 0){
            updateOutput("This combination is getting close to breaking the lock..\nCorrect Numbers:"+correctNumber+"\nCorrect Placment:"+correctPlace+"\n"+vaultCombo);
            updateCounters(correctNumber,correctPlace);
        }else{
            updateOutput("Something is sticking in this lock combination.\nCorrect Numbers:"+correctNumber+"\n"+vaultCombo);
            updateCounters(correctNumber,correctPlace);
        }
    }else{
        //updateOutput("Submiting Vault Code ("+guessCode+") \nAttempt #" + attempts);
        updateOutput("Everything is wrong about this combination!\n"+ guessCode +"\n"+vaultCombo);
        updateCounters(correctNumber,correctPlace);
    }
    //updateStats();
}

function numberUP(element){
    var inputNumber = document.getElementById(element);
    var currentValue = parseInt(inputNumber.value) || 0;
    if (currentValue < 9) {
        inputNumber.value = currentValue + 1;
    }else if(currentValue = 10) {
        inputNumber.value = 0;
    }
}

function numberDOWN(element){
    var inputNumber = document.getElementById(element);
    var currentValue = parseInt(inputNumber.value) || 10;
    if (currentValue > 0) {
        inputNumber.value = currentValue - 1;
    }else if(currentValue = 0) {
        inputNumber.value = 10;
    }
}

function loadGame(){
    vaultCombo = [numberGenerator(),numberGenerator(),numberGenerator(),numberGenerator()]
    attempts = 0;
    this.document.querySelectorAll('input').forEach((element)=>{
        element.value = 0
    });
    
    // ---------- HINT 1 ---------- //
    if(isOdd(vaultCombo[0])){
        this.document.getElementById('hint-1').innerText = "ODD";
    }else{
        this.document.getElementById('hint-1').innerText = "EVEN";
    }
    if(isOdd(vaultCombo[1])){
        this.document.getElementById('hint-1').innerText += " / ODD";
    }else{
        this.document.getElementById('hint-1').innerText += " / EVEN";
    }
    if(isOdd(vaultCombo[2])){
        this.document.getElementById('hint-1').innerText += " / ODD";
    }else{
        this.document.getElementById('hint-1').innerText += " / EVEN";
    }
    if(isOdd(vaultCombo[3])){
        this.document.getElementById('hint-1').innerText += " / ODD";
    }else{
        this.document.getElementById('hint-1').innerText += " / EVEN";
    }

    // ---------- HINT 2 ---------- //
    this.document.getElementById('hint-2').innerText = vaultCombo[0] + vaultCombo[1];
    
    // ---------- HINT 3 ---------- //
    this.document.getElementById('hint-3').innerText = vaultCombo[0] + vaultCombo[2];

    // ---------- HINT 4 ---------- //
    this.document.getElementById('hint-4').innerText = vaultCombo[0] + vaultCombo[1] + vaultCombo[2];

    return vaultCombo;
}

if(!(heroName )){
    alert("Hero Profile is missing");
    window.location = "index.html"
}else{
    
    document.getElementById('vault-gamecount').innerText = gameCount || 0;
    document.getElementById('vault-min').innerText = magicMin;
    document.getElementById('vault-max').innerText = magicMax;

    document.getElementById('button-submit').addEventListener('click',function(e){
        checkGuess();
    })

    document.querySelectorAll('input').value = 0;

    document.querySelectorAll('#button-up').forEach((btn)=>{
        btn.addEventListener('click',function(e){
            numberUP("input-number"+btn.value);
        });
    });
    document.querySelectorAll('#button-down').forEach((btn)=>{
        btn.addEventListener('click',function(e){
            numberDOWN("input-number"+btn.value);
        })
    });

    document.getElementById("newgame-yes").addEventListener("click", function () {
        document.getElementById("newgameModal").style.display = "none";
        vaultCombo = loadGame();
    });

    document.getElementById("newgame-no").addEventListener("click", function () {
        window.location.href = 'profile.html'
    });

    document.getElementById("button-ability").addEventListener("click", function () {
        if(parseInt(ability_count) >= 0){
            applyAbilityHint(localStorage.getItem("ability"));
            ability_count--;
        }else{
            alert("You have no more ability uses left"+ability_count);
        }
        
    });

    // When the user clicks on <span> (x), close the modal
    var span = document.getElementsByClassName("close")[0];
    span.onclick = function() {
        modal.style.display = "none";
    }

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
    window.onkeydown = function(event) {
        modal.style.display = "none";
    }

    window.onload = function(event) {
        vaultCombo = loadGame();
    }
}