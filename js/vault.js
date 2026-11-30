var heroName = localStorage.getItem("name");
var ability = localStorage.getItem("ability");
var personality = localStorage.getItem("personality");
var ability_count = 5;
var attempts = 1;
var gameCount = parseInt(localStorage.getItem("vault-gamecount")) || 0;
var magicMin = parseInt(localStorage.getItem("vault-min")) || null;
var magicMax = parseInt(localStorage.getItem("vault-max")) || null;
var vaultCombo = [0,0,0]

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

function applyAbilityHint() {
    var inputNumber = document.getElementById("input-number");
    var currentValue = parseInt(inputNumber.value) || 50;

    if(ability_count < 1){
        alert("Your tried to activate your ability but nothing happens...");
        document.getElementById('button-ability').disabled = true;
    }else if (ability === "Fire") {
        // Fire: reveal if within 10
        if (Math.abs(currentValue - magicNumber) <= 10) {
            alert("Your fire sense tingles! You're getting warm... very close!");
        } else {
            alert("Your flames feel cold. You're far from the magic number.");
        }
    } else if (ability === "Water") {
        // Water: reveal if higher or lower
        if (magicNumber % 2 === 0) {
            msg = "The current flows evenly ";
        } else {
            msg = "The current has an odd flow to it ";
        }
        if(magicNumber % 3 === 0){
            msg += "and can be divided into three rivers." 
        }else if(isPrime(magicNumber)){
            msg += "and is in its prime!" 
        }
        alert(msg)
    } else if (ability === "Lightning") {
        // Lightning: reveal a random number close to the magic number
        var hint = magicNumber + Math.floor(Math.random() * 11) - 5;
        hint = Math.max(1, Math.min(100, hint));
        alert("A lightning flash reveals a glimpse: the number is near " + hint + "!");
    } else if (ability === "Nature") {
        // Nature: reveal which quarter the number is in
        if (magicNumber <= 25) {
            alert("The roots grow shallow... the number is between 1 and 25.");
        } else if (magicNumber <= 50) {
            alert("The saplings reach mid-height... the number is between 26 and 50.");
        } else if (magicNumber <= 75) {
            alert("The trees grow tall... the number is between 51 and 75.");
        } else {
            alert("The canopy touches the sky... the number is between 76 and 100.");
        }
    }
    ability_count -= 1
}

function checkGuess() {
    attempts++;
    document.getElementById('guess-counter').innerText = attempts;
    var correctNumber = 0;
    var correctPlace = 0;
    var  vaultTest = vaultCombo;

    var index = 0;
    var guessCode = [document.getElementById('input-number1').value,document.getElementById('input-number2').value,document.getElementById('input-number3').value];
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
    vaultCombo = [numberGenerator(),numberGenerator(),numberGenerator()]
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