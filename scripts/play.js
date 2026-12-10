// Query selectors for the game container and buttons.
const gameContainer = document.querySelector(".game-container");
const upButton = document.querySelector(".up-button");
const downButton = document.querySelector(".down-button");
const selectButton = document.querySelector(".select-button");
const endingSound = new Audio("sounds/trackhiss.ogg");

// Story and choices.
const scenes = {
  intro: {
    prompt:
      "There's a knock at the door. You take your time answering it, a soaked and dirty package lays at your doorstep.",
    choices: [
      {text: "Bring the package inside?", next: "opened"},
      {text: "Leave it there.", next: "ending1"},
    ],
  },
  opened: {
    prompt:
      "As much as you want to ignore it, anything being sent here could help you in your mission. You open the package and find a VHS tape, you know this is probably a trap but you're desperate for any information you can get. You put the tape in the VCR and press play, but the phone starts ringing.",
    choices: [
      {text: "Ignore the phone, play the tape.", next: "tape"},
      {text: "Answer the phone.", next: "phone"},
    ],
  },
  tape: {
    prompt:
      "Your hand hesitates over the play button for a second before you press it. The VCR whirs and familiar images begin to play on the screen. The video is of your childhood home in flames, a consequence for playing with forces you didn't understand at the time. A voice calls out from the video, 'You won't be able to stop it on your own, let me help you.'",
    choices: [
      {text: "Accept the help.", next: "help"},
      {text: "Reject the help.", next: "ending3"},
    ],
  },
  help: {
    prompt:
      "The voice guides you to the study in the house. In the study there is a ritual book and a candle. The ritual book has pages torn out, but the voice emminating from the TV guides you through the missing pieces. You chalk a circle in the middle of the living room and place the VHS tape in the center. You light the candle and the flames makes you freeze in place.",
    choices: [
      {text: "Calm your nerves and continue.", next: "ritual"},
      {text: "Why are you listening to it? Stop the ritual.", next: "ending3"},
    ],
  },
  ritual: {
    prompt:
      "You complete the incantations and feel a violent pull on your soul. It's trying to take back control of this body. Your inexperience with occult is showing, but you try to hold on the best you can. In the midst of your thrashing the ritual candle is knocked over and a fire begins to start.",
    choices: [
      {text: "Put up a struggle.", next: "ending4"},
      {text: "Stop the fire.", next: "ending2"},
    ],
  },
  phone: {
    prompt:
      "You answer the phone and the voice on the other end identifies themselves as your apprentice. They tell you that they've found the last few pages of the ritual book for the case they've been working on. While they talk you wander to the study and pull the ritual book off the shelf. The incantation is used to communicate with the spirit world, but doing so leaves you vulnerable to possession.",
    choices: [
      {text: "Complete the ritual.", next: "ritualbad"},
      {text: "Weigh the risks, and decide not to proceed.", next: "ending1"},
    ],
  },
  ritualbad: {
    prompt:
      "You chalk a circle in the middle of the living room and your apprentice said to place items of significace in the center. You pull a key from your pocket, the key to your childhood home, the key you used in your first ritual with the demon that killed you and your family.",
    choices: [
      {text: "Place the VHS tape and the key in the center.", next: "ending5"},
      {text: "Place the key in the center.", next: "communication"},
    ],
  },
  communication: {
    prompt:
      "You place the key in the center of the circle and begin the incantation. You open a line of communication with the spirit world, and call out for the demon that hurt you. The response you get was not what you expected. Where you expected a confrontation with the demon, you instead find pleas from your family asking you to come back to them.",
    choices: [{text: "Go home.", next: "home"}],
  },
  home: {
    prompt:
      "You eject the VHS tape from the VCR and place it in the center of the circle. It's time to give this body back to its rightful owner. You complete the incantation and feel a pull on your soul.",
    choices: [{text: "Let go of your anger.", next: "ending6"}],
  },

  // Endings.

  ending1: {
    prompt:
      "COWARD: You just can't go through with this. It's only a matter of time before your actions catch back up to you.",
    choices: [{text: "Restart?", next: "intro"}],
  },
  ending2: {
    prompt:
      "BACK AGAIN: The spirit prioritized putting out the fire allowing you to gain control of your body again.The ritual succeeeds but you feel sorry you weren't able to help this lost soul. However, you can't help anyone if you get your body snatched.",
    choices: [{text: "Restart?", next: "intro"}],
  },
  ending3: {
    prompt:
      "UNFINISHED WORK: That was a good try. They almost got you to hand this body back over. You feel sorry you're puppetting someone that tried to help you, but you have a family to avenge and to achieve your goals you need a body.",
    choices: [{text: "Restart?", next: "intro"}],
  },
  ending4: {
    prompt:
      "FLAMES: You ignore the fire brewing to hold control of this body - it is your last chance to avenge your family. The house erupts into flames and your insatiable quest for revenge has led you back to how you died in the first place.",
    choices: [{text: "Restart?", next: "intro"}],
  },
  ending5: {
    prompt:
      "FUSED: Something isn't right. The ritual backfires and both souls are fused together. However, with the investigators experience, maybe getting revenge on that demon will be easier now.",
    choices: [{text: "Restart?", next: "intro"}],
  },
  ending6: {
    prompt:
      "REST: With control of your own body again and the full story, you understand how to help this spirit find peace. You return their new vessel, the tape, to the ruin of their family home - now they can be with their family again. Performing a cleansing ceremony to lay not only them, but their family to rest once and for all. Next, to have your apprentice hunt down the demon that caused this all, you are retired after all and you knew you shouldn't have taken on this case.",
    choices: [{text: "Restart?", next: "intro"}],
  },
};

// Initialize the current scene and selected choice.
let currentScene = "intro";
let selectedChoice = 0;

// Function to render the current scene and choices.
function renderScene() {
  const scene = scenes[currentScene];
  const choiceMarkup = scene.choices
    .map(
      (choice, index) => `
				<li class="game-choice${index === selectedChoice ? " is-selected" : ""}">
					<span class="choice-marker" aria-hidden="true">${index === selectedChoice ? ">" : " "}</span>
					<span>${choice.text}</span>
				</li>`,
    )
    .join("");

  gameContainer.innerHTML = `
		<p class="prompt-text">${scene.prompt}</p>
		<ol class="choice-list" aria-label="Choices">
			${choiceMarkup}
		</ol>
		<p class="choice-status">${selectedChoice + 1} / ${scene.choices.length}</p>
	`;
}

// Function to move the selection up or down.
function moveSelection(direction) {
  const choiceCount = scenes[currentScene].choices.length;
  selectedChoice = (selectedChoice + direction + choiceCount) % choiceCount;
  renderScene();
}

// Function to unlock endings and play ending sound.
function selectChoice() {
  currentScene = scenes[currentScene].choices[selectedChoice].next;
  if (currentScene.startsWith("ending")) {
    endingSound.currentTime = 0;
    endingSound.play();
  }
  if (currentScene === "ending1") {
    window.unlockEnding(1);
  }
  if (currentScene === "ending2") {
    window.unlockEnding(2);
  }
  if (currentScene === "ending3") {
    window.unlockEnding(3);
  }
  if (currentScene === "ending4") {
    window.unlockEnding(4);
  }
  if (currentScene === "ending5") {
    window.unlockEnding(5);
  }
  if (currentScene === "ending6") {
    window.unlockEnding(6);
  }
  selectedChoice = 0;
  renderScene();
}

// Event listeners for the buttons.
upButton.addEventListener("click", () => moveSelection(-1));
downButton.addEventListener("click", () => moveSelection(1));
selectButton.addEventListener("click", selectChoice);

renderScene();
