
$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used

  // Called function to update the name, happiness, and weight of our pet in our HTML
  checkAndUpdatePetInfoInHtml();

  // When each button is clicked, it will "call" function for that button (functions are below)
  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  
  // Show overlay on load
  $("#name-overlay").show();
  // Updates the web page title to be the name of the pet.
  $("#name-submit").click(function() {
    const inputName = $("#name-input").val();
    if (inputName) 
    {
      pet_info.name = inputName;
      $(".name").text(pet_info.name);
      $("title").text(pet_info.name);
      $("#name-overlay").fadeOut(400);
    }
    else{}
  });

  // Start the idle animation
  startIdleAnim();

})
// Add a variable "pet_info" equal to an object with the name (string), weight (number), and happiness (number) of your pet
var pet_info = {name:"My Pet Name", weight:3.0, happiness:3, isDead:false};
const petImg = $(".pet-image");
var playSheet = [
  "images/play1.png",
  "images/play2.png",
  "images/play3.png",
  "images/play4.png",
  "images/play5.png",
  "images/play6.png",
  "images/play7.png",
  "images/play8.png"
];
var excerSheet = [
  "images/exer1.png",
  "images/exer2.png",
  "images/exer3.png",
  "images/exer4.png",
  "images/exer5.png",
  "images/exer6.png",
  "images/exer7.png",
  "images/exer8.png",
  "images/exer9.png",
  "images/exer10.png",
];


// randomly cycle the idle image.
let idleInterval = null;
function startIdleAnim() 
{
  // play on a loop
  idleInterval = setInterval(() => 
  {
    petImg.attr("src","images/idle2.png");
    setTimeout(() => 
      {petImg.attr("src", "images/idle1.png");},2000);
  }, 8000);
}

function stopIdleAnim()
{
  // clear interval
  clearInterval(idleInterval);
  idleInterval = null;
}

// holds the interval value
let playInterval = null;
function playAnim(spriteSheet, w, h, speed)
{
  stopIdleAnim();
  // play animation
  let i = 0;
  const sheetLength = spriteSheet.length;
  playInterval = setInterval(() =>
  {
    petImg.attr("src", spriteSheet[i]);
    i++;
    if(i >= sheetLength)
    {
      clearInterval(playInterval);
      playInterval = null;
      pet_info.happiness += h;
      pet_info.weight += w;
      checkAndUpdatePetInfoInHtml();

    }
  }, speed);
  setTimeout(4);
  startIdleAnim();

}

function clickedTreatButton()
{
  if(pet_info.isDead != true)
  {
    stopIdleAnim();
    petImg.addClass("eat").attr("src", "images/eat.png");

  // after 1 second, return to idle1 and hop
    setTimeout(() => 
    {
      petImg.removeClass("eat").attr("src", "images/idle1.png");
      // hop animation (fade + small jump)
      petImg.animate({ bottom: "+=20px", opacity: 0.7 },100)
        .animate({ bottom: "-=20px", opacity: 1 },100, ()=>
        {
          // update stats, restart anims
          pet_info.happiness += 0.25;
          pet_info.weight += 0.5;
          checkAndUpdatePetInfoInHtml();
          startIdleAnim();
          
        });
    }, 1000);
  }
}

function clickedPlayButton() 
{
  if(pet_info.isDead != true)
  {
    stopIdleAnim();
    playAnim(playSheet, -0.25, 0.25, 500);

  }
}

function clickedExerciseButton() 
{
  if(pet_info.isDead != true)
  {
    stopIdleAnim();
    playAnim(excerSheet, -0.5, -0.5, 100);

  }
}

function checkAndUpdatePetInfoInHtml() 
{
  checkWeightAndHappinessBeforeUpdating();  
  updatePetInfoInHtml();

}
    
function checkWeightAndHappinessBeforeUpdating() 
{
  // Add conditional so if weight is lower than zero.
  if (pet_info.weight <= 0 || pet_info.weight >= 10)
  {
    petImg.attr("src","images/dead.png");
    stopIdleAnim();

    pet_info.isDead = true;

  }

}

// Updates your HTML with the current values in your pet_info object
function updatePetInfoInHtml() {
  $('.name').text(pet_info['name']);
  $('.weight').text(pet_info['weight']);
  $('.happiness').text(pet_info['happiness']);

}
  