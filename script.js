$(function () {
  checkAndUpdatePetInfoInHtml();
  showSpeechBubble("Hi! I'm " + pet_info.name + "! Let's be friends!");

  $(".treat-button").click(clickedTreatButton);
  $(".play-button").click(clickedPlayButton);
  $(".exercise-button").click(clickedExerciseButton);
  $(".nap-button").click(clickedNapButton);
  $(".bath-button").click(clickedBathButton);
  $(".vet-button").click(clickedVetButton);
});

var pet_info = {
  name: "Puppy",
  weight: 25,
  happiness: 5,
  energy: 8
};

// random pet comments shown in speech bubble
// Arrays of strings per action, and one at random each time
var quips = {
  treat:    ["Yum yum!", "More please!", "10/10 would eat again.", "That hit the spot!"],
  play:     ["This is the BEST day!", "Fetch? Again? Yes please!", "I could do this forever!"],
  exercise: ["Okay… I need a nap.", "My legs hurt but I feel great.", "Are we done yet?", "how much longer?"],
  nap:      ["Zzz… zzz… zzz…", "Sweet dreams of squirrels.", "Five more minutes…"],
  bath:     ["I tolerate this.", "I smell good now.", "Did you really have to?"],
  vet:      ["I'm perfectly healthy, see?", "I do NOT like this place.", "Back to full health!"]
};

function clickedTreatButton() {
  pet_info.happiness += 2;
  pet_info.weight += 1.5;
  wakeUpPet();
  animatePet("bounce");
  showSpeechBubble(randomQuip("treat"));
  checkAndUpdatePetInfoInHtml();
}

function clickedPlayButton() {
  pet_info.happiness += 1.5;
  pet_info.weight -= 1;
  pet_info.energy -= 1;
  wakeUpPet();
  animatePet("bounce");
  showSpeechBubble(randomQuip("play"));
  checkAndUpdatePetInfoInHtml();
}

function clickedExerciseButton() {
  pet_info.happiness -= 1;
  pet_info.weight -= 2;
  pet_info.energy -= 2;
  wakeUpPet();
  animatePet("shake");
  showSpeechBubble(randomQuip("exercise"));
  checkAndUpdatePetInfoInHtml();
}

//Nap (new button)
// Restores energy and gives a small happiness boost
// also updates the "energy" stat displayed in HTML
function clickedNapButton() {
  pet_info.energy += 3;
  pet_info.happiness += 0.5;

  // Re-enable the buttons using .click()
  $(".treat-button").off("click").click(clickedTreatButton);
  $(".play-button").off("click").click(clickedPlayButton);
  $(".exercise-button").off("click").click(clickedExerciseButton);
  $(".bath-button").off("click").click(clickedBathButton);
  $(".vet-button").off("click").click(clickedVetButton);

  // Restore the button visibility
  $(".button-container button").fadeTo(300, 1.0);
  showSpeechBubble(randomQuip("nap"));
  $(".pet-image").attr("src", "images/58.png");
  checkAndUpdatePetInfoInHtml();
}

// Bath (new button)
// Slightly lowers happines, no other real purpose, just fun exttra action
function clickedBathButton() {
  pet_info.happiness -= 0.5;
  wakeUpPet();
  animatePet("shake");
  showSpeechBubble(randomQuip("bath"));
  checkAndUpdatePetInfoInHtml();
}

// Vet Visit (new button)
// brings an unhealthy weight or happiness back into a safe range
// can be used to help out if things go too low or too high
function clickedVetButton() {
  if (pet_info.weight < 8) pet_info.weight = 12;
  if (pet_info.weight > 40) pet_info.weight = 25;
  if (pet_info.happiness < 2) pet_info.happiness = 4;
  pet_info.energy = Math.min(pet_info.energy + 2, 10);
  wakeUpPet();
  animatePet("bounce");
  showSpeechBubble(randomQuip("vet"));
  checkAndUpdatePetInfoInHtml();
}

function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

// stops values at zero (and max cap)
// Prevents weight, happiness, or energy from going negative
function checkWeightAndHappinessBeforeUpdating() {

  //jQuery unique method #1: .off()
  // .off() removes event handlers that were attached .click().
  // I use this to "lock" the game when energy hits 0, forcing a nap.
  // also had to use in my nap button function to fix bug hwere energy was being instantly drained
  // Documentation: https://api.jquery.com/off/
  if (pet_info.energy <= 0) {
    pet_info.energy = 0;
    // Disable all buttons except the Nap button
    $(".treat-button, .play-button, .exercise-button, .bath-button, .vet-button").off("click");

    // Makes the buttons look "greyed out" so the user knows they are disabled.
    $(".button-container button").not(".nap-button").fadeTo(300, 0.3);
    showSpeechBubble("I'm too exhausted to move... I need a nap! 😴");
  }
  if (pet_info.weight < 0) pet_info.weight = 0;
  if (pet_info.happiness < 0) pet_info.happiness = 0;
  if (pet_info.energy < 0) pet_info.energy = 0;
  if (pet_info.weight > 60) pet_info.weight = 60;
  if (pet_info.happiness > 10) pet_info.happiness = 10;
  if (pet_info.energy > 10) pet_info.energy = 10;
}

// this changes the image back to the default if the pet has been sleeping
function wakeUpPet() {
  $(".pet-image").attr("src", "images/Adobe Express - file (1).png");
}

function updatePetInfoInHtml() {
  $(".name").text(pet_info.name);
  $(".weight").text(Math.round(pet_info.weight));
  $(".happiness").text(Math.round(pet_info.happiness));
  $(".energy").text(Math.round(pet_info.energy)); // New stat display

//jQuery unique method #2: .fadeTo()
  // Use: Adjusts opacity to show the pet is "fading out" from exhaustion. Will return to normal once they have more energy
  // Documentation: https://api.jquery.com/fadeTo/
  if (pet_info.energy < 3) {
    $(".pet-image").fadeTo(500, 0.4); // 40% opacity (looks tired/faint)
  } else {
    $(".pet-image").fadeTo(500, 1.0); // 100% opacity (looks healthy)
  }
  if (pet_info.energy <= 2 && pet_info.energy > 0) {
    showSpeechBubble("I'm so tired... I need a nap!");
  }

  // extra jQuery method.animate()
  // .animate() smoothly transitions CSS numeric properties over a duration.
  // We animate the mood bar's width (as a % of happiness out of 10) so it changes with its mood
  // only realised it was taken after but thought it was cool to keep in!
  // https://api.jquery.com/animate/
  var pct = Math.min(100, Math.max(0, pet_info.happiness * 10));
  $(".mood-fill").animate({ width: pct + "%" }, 400);
}

// Displays a comment from the pet inside the page no alert() or console.log()
// The bubble auto-hides after 3 seconds
var bubbleTimer;
function showSpeechBubble(text) {
  clearTimeout(bubbleTimer);
  var $bubble = $("#speech-bubble");
  $bubble.text(text).stop(true, true).show().css("opacity", 1);
  bubbleTimer = setTimeout(function () {
    $bubble.fadeOut(500);
  }, 3000);
}

// random quip helper
function randomQuip(key) {
  var arr = quips[key];
  return arr[Math.floor(Math.random() * arr.length)];
}

// Pet animation
// Adds a temporary CSS animation either bounce or skake to the pet image
// then removes it after the animation duration to allow  it to be re-triggering
function animatePet(type) {
  var $img = $(".pet-image");
  $img.addClass(type);
  setTimeout(function () { $img.removeClass(type); }, 450);
}

function testLogging() {
  console.log("Standard log: The pet is doing great!");
  console.info("Info: Energy level is currently " + pet_info.energy);
  console.warn("Warning: Happiness is dropping!");
  console.error("Error: Failed to fetch virtual pet treats!");

  // Log Table
  console.table([
    { Stat: "Weight", Value: pet_info.weight },
    { Stat: "Happiness", Value: pet_info.happiness },
    { Stat: "Energy", Value: pet_info.energy }
  ]);

  // Log Group
  console.group("Pet State Snapshot");
  console.log("Name: " + pet_info.name);
  console.log("Mood: Stable");
  console.groupEnd();

  // Log Custom (CSS)
  console.log("%c SUCCESS: DevTools Demo Loaded ", "background: #1D9E75; color: white; border-radius: 5px; padding: 2px;");
}

function trigger404() {
  // Causes 404 network error by trying to load a non-existent image
  let img = new Image();
  img.src = "images/missing_asset_12345.png";
}

function triggerTypeError() {
  //Cannot read property 'foo' of undefined
  let ghost;
  console.log(ghost.foo);
}

function triggerViolation() {
  // Causes a Violation by blocking the main thread
  console.log("Starting heavy loop...");
  const start = Date.now();
  while (Date.now() - start < 100) { } // Blocks for 100ms
  console.log("Violation triggered (check 'Verbose' in filter)");
}

//Reproduce a bug
function buggyMath() {
  let bonus = "5"; // String instead of Number
  let total = pet_info.happiness + bonus; 
  console.log("Buggy Result (Concatenation):", total);
  alert("Check the console! Your happiness is now " + total + " (a string bug).");
}