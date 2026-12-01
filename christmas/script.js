/* script.js */
const snow = document.querySelector(".snow");
const flakes = document.createDocumentFragment();

for (let index = 0; index < 45; index += 1) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.style.setProperty("--left", `${Math.random() * 100}%`);
  flake.style.setProperty("--size", `${2 + Math.random() * 5}px`);
  flake.style.setProperty("--opacity", 0.2 + Math.random() * 0.55);
  flake.style.setProperty("--duration", `${9 + Math.random() * 12}s`);
  flake.style.setProperty("--delay", `${-Math.random() * 21}s`);
  flake.style.setProperty("--rest-top", `${Math.random() * 100}%`);
  flakes.append(flake);
}

snow.append(flakes);

const startButton = document.querySelector("#start-button");
const welcomeScreen = document.querySelector("#welcome-screen");
const entryScreen = document.querySelector("#entry-screen");
const benjiWelcomeScreen = document.querySelector("#benji-welcome-screen");

document.querySelector("#choose-james").addEventListener("click", () => {
  entryScreen.hidden = true;
  welcomeScreen.hidden = false;
  document.title = "James: Ready to puzzle?";
  document.querySelector("#welcome-heading").focus();
});

document.querySelector("#choose-benji").addEventListener("click", () => {
  entryScreen.hidden = true;
  benjiWelcomeScreen.hidden = false;
  document.title = "Benji: Ready to puzzle?";
  document.querySelector("#benji-welcome-heading").focus();
});

const rulesScreen = document.querySelector("#rules-screen");
const rulesHeading = document.querySelector("#rules-heading");
const okButton = document.querySelector("#ok-button");
const puzzleScreen = document.querySelector("#puzzle-screen");
const puzzleHeading = document.querySelector("#puzzle-heading");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#message");
const puzzleTwoButton = document.querySelector("#puzzle-two-button");
const beforeMathsScreen = document.querySelector("#before-maths-screen");
const beforeMathsHeading = document.querySelector("#before-maths-heading");
const beforePuzzleThreeScreen = document.querySelector("#before-puzzle-three-screen");
const beforePuzzleThreeHeading = document.querySelector("#before-puzzle-three-heading");
const puzzleThreeButton = document.querySelector("#puzzle-three-button");
const mathsScreen = document.querySelector("#maths-screen");
const mathsHeading = document.querySelector("#maths-heading");
const mathsForm = document.querySelector("#maths-form");
const mathsMessage = document.querySelector("#maths-message");
const mathsAnswers = [
  { input: document.querySelector("#tree-answer"), expected: 3 },
  { input: document.querySelector("#reindeer-answer"), expected: 5 },
  { input: document.querySelector("#present-answer"), expected: 4 },
];

startButton.addEventListener("click", () => {
  welcomeScreen.hidden = true;
  rulesScreen.hidden = false;
  document.title = "How to play";
  rulesHeading.focus();
});

okButton.addEventListener("click", () => {
  rulesScreen.hidden = true;
  puzzleScreen.hidden = false;
  document.title = "Puzzle 1";
  puzzleHeading.focus();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const password = passwordInput.value.trim().toUpperCase();

  if (password === "SANTA") {
    passwordInput.removeAttribute("aria-invalid");
    message.textContent = "";
    puzzleScreen.hidden = true;
    beforeMathsScreen.hidden = false;
    document.title = "Ready for Puzzle 2?";
    beforeMathsHeading.focus();
  } else {
    passwordInput.setAttribute("aria-invalid", "true");
    message.textContent = password
      ? "Not quite! Try the first letter of each answer, from 1 to 5."
      : "Type your password first. Use the first letter of each answer!";
    passwordInput.focus();
  }
});

passwordInput.addEventListener("input", () => {
  passwordInput.removeAttribute("aria-invalid");
  message.textContent = "";
});

puzzleTwoButton.addEventListener("click", () => {
  beforeMathsScreen.hidden = true;
  mathsScreen.hidden = false;
  document.title = "Puzzle 2";
  mathsHeading.focus();
});

mathsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const incorrectAnswers = mathsAnswers.filter(({ input, expected }) => {
    const value = input.value.trim();
    const correct = /^\d+$/.test(value) && Number(value) === expected;
    if (correct) {
      input.removeAttribute("aria-invalid");
    } else {
      input.setAttribute("aria-invalid", "true");
    }
    return !correct;
  });

  if (incorrectAnswers.length === 0) {
    mathsMessage.textContent = "";
    mathsScreen.hidden = true;
    beforePuzzleThreeScreen.hidden = false;
    document.title = "Ready for Puzzle 3?";
    beforePuzzleThreeHeading.focus();
  } else {
    mathsMessage.textContent = mathsAnswers.some(({ input }) => !input.value.trim())
      ? "Put a number in every box. Start with tree + tree = 6!"
      : "Not quite! Try the sums again. The same picture always means the same number.";
    incorrectAnswers[0].input.focus();
  }
});

mathsForm.addEventListener("input", () => {
  mathsAnswers.forEach(({ input }) => input.removeAttribute("aria-invalid"));
  mathsMessage.textContent = "";
});

puzzleThreeButton.addEventListener("click", () => {
  beforePuzzleThreeScreen.hidden = true;
  oddScreen.hidden = false;
  document.title = "Puzzle 3";
  renderOddRound();
  oddHeading.focus();
});

const oddScreen = document.querySelector("#odd-screen");
const oddHeading = document.querySelector("#odd-heading");
const oddRoundHeading = document.querySelector("#odd-round-heading");
const oddGrid = document.querySelector("#odd-grid");
const oddConfirm = document.querySelector("#odd-confirm");
const oddMessage = document.querySelector("#odd-message");
const afterOddScreen = document.querySelector("#after-odd-screen");
const afterOddHeading = document.querySelector("#after-odd-heading");

const oddRounds = [
  {
    name: "Snowflakes",
    description: "Snowflake with six arms",
    oddDescription: "Snowflake with four arms",
    drawing: (different) => {
      const arms = different ? 4 : 6;
      const branches = Array.from({ length: arms }, (_, index) =>
        `<path transform="rotate(${index * 360 / arms} 50 50)" d="M50 50V12 M50 26L39 17 M50 26L61 17"/>`
      ).join("");
      return `<g fill="none" stroke="#dcf5ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${branches}</g>`;
    },
  },
  {
    name: "Reindeer",
    description: "Reindeer with two antlers",
    oddDescription: "Reindeer with one antler",
    drawing: (different) => `
      <g fill="none" stroke="#e1b580" stroke-width="6" stroke-linecap="round">
        <path d="M36 39L28 12 M32 26L18 22 M30 19L37 10"/>
        ${different ? "" : '<path d="M64 39L72 12 M68 26L82 22 M70 19L63 10"/>'}
      </g>
      <ellipse cx="25" cy="45" rx="14" ry="9" fill="#c99562" transform="rotate(25 25 45)"/>
      <ellipse cx="75" cy="45" rx="14" ry="9" fill="#c99562" transform="rotate(-25 75 45)"/>
      <ellipse cx="50" cy="59" rx="25" ry="29" fill="#c99562"/>
      <ellipse cx="50" cy="74" rx="17" ry="12" fill="#f3d9b4"/>
      <g fill="#172d3d"><circle cx="40" cy="55" r="3"/><circle cx="60" cy="55" r="3"/></g>
      <ellipse cx="50" cy="69" rx="8" ry="6" fill="#f06c68"/>`,
  },
  {
    name: "Trees",
    description: "Christmas tree with a star on top",
    oddDescription: "Christmas tree with a round bauble on top",
    drawing: (different) => `
      <path d="M44 76H56V94H44Z" fill="#c99562"/>
      <path d="M50 20L70 45H62L80 65H69L88 83H12L31 65H20L38 45H30Z" fill="#66c69a"/>
      <g fill="#f06c68"><circle cx="43" cy="43" r="4"/><circle cx="58" cy="59" r="4"/><circle cx="35" cy="73" r="4"/></g>
      ${different
        ? '<circle cx="50" cy="15" r="10" fill="#ffda84"/>'
        : '<path d="M50 3L54 11L63 12L56 19L58 28L50 23L42 28L44 19L37 12L46 11Z" fill="#ffda84"/>'}`,
  },
];

let oddRoundIndex = 0;
let oddAnswerIndex = -1;
let selectedOddIndex = null;

function renderOddRound() {
  const round = oddRounds[oddRoundIndex];
  oddAnswerIndex = Math.floor(Math.random() * 9);
  selectedOddIndex = null;
  oddRoundHeading.textContent = `${oddRoundIndex + 1} of 3: ${round.name}`;
  oddMessage.textContent = "";
  oddGrid.replaceChildren();

  for (let index = 0; index < 9; index += 1) {
    const different = index === oddAnswerIndex;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "odd-tile";
    tile.setAttribute("aria-pressed", "false");
    const description = different ? round.oddDescription : round.description;
    tile.dataset.description = description;
    tile.setAttribute("aria-label", `Card ${index + 1}, face down`);
    tile.innerHTML = `<span class="odd-card" aria-hidden="true"><span class="odd-card-back">?</span><span class="odd-card-front"><svg viewBox="0 0 100 100" focusable="false">${round.drawing(different)}</svg></span></span>`;
    tile.addEventListener("click", () => {
      selectedOddIndex = index;
      for (const [otherIndex, otherTile] of Array.from(oddGrid.children).entries()) {
        const faceUp = otherTile === tile;
        otherTile.setAttribute("aria-pressed", String(faceUp));
        otherTile.setAttribute("aria-label", faceUp
          ? `Card ${otherIndex + 1}, face up: ${otherTile.dataset.description}`
          : `Card ${otherIndex + 1}, face down`);
      }
      oddMessage.textContent = "";
    });
    oddGrid.append(tile);
  }
}

oddConfirm.addEventListener("click", () => {
  if (selectedOddIndex === null) {
    oddMessage.textContent = "Turn a card face-up first, then press Confirm!";
    return;
  }

  if (selectedOddIndex !== oddAnswerIndex) {
    oddMessage.textContent = "Not quite! Look closely and try another picture.";
    return;
  }

  oddRoundIndex += 1;
  if (oddRoundIndex < oddRounds.length) {
    renderOddRound();
    oddMessage.textContent = "Well spotted! Now find the next odd one out.";
    oddRoundHeading.focus();
  } else {
    oddScreen.hidden = true;
    afterOddScreen.hidden = false;
    document.title = "Puzzle 3 complete!";
    afterOddHeading.focus();
  }
});

const jigsawScreen = document.querySelector("#jigsaw-screen");
const jigsawHeading = document.querySelector("#jigsaw-heading");
const jigsawBoard = document.querySelector("#jigsaw-board");
const jigsawTray = document.querySelector("#jigsaw-tray");
const jigsawProgress = document.querySelector("#jigsaw-progress");
const jigsawMessage = document.querySelector("#jigsaw-message");
const jigsawForm = document.querySelector("#jigsaw-form");
const jigsawPassword = document.querySelector("#jigsaw-password");
const jigsawPasswordMessage = document.querySelector("#jigsaw-password-message");
let selectedPiece = null;
let placedPieces = 0;
let drag = null;
let suppressPieceClick = false;

document.querySelector("#puzzle-four-button").addEventListener("click", () => {
  afterOddScreen.hidden = true;
  jigsawScreen.hidden = false;
  document.title = "Puzzle 4";
  buildJigsaw();
  jigsawHeading.focus();
});

function jigsawEdge(x1, y1, x2, y2, bump) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const point = (fraction, height = 0) =>
    `${x1 + dx * fraction + dy / length * height} ${y1 + dy * fraction - dx / length * height}`;
  if (!bump) return `L${x2} ${y2}`;
  return `L${point(0.35)} C${point(0.35, bump * 0.2)} ${point(0.25, bump)} ${point(0.5, bump)} C${point(0.75, bump)} ${point(0.65, bump * 0.2)} ${point(0.65)} L${x2} ${y2}`;
}

function jigsawPicture(index) {
  const column = index % 3;
  const row = Math.floor(index / 3);
  const x = column * 100;
  const y = row * 90;
  const path = `M${x} ${y} ${jigsawEdge(x, y, x + 100, y, row ? -14 : 0)}
    ${jigsawEdge(x + 100, y, x + 100, y + 90, column < 2 ? 14 : 0)}
    ${jigsawEdge(x + 100, y + 90, x, y + 90, row ? 0 : 14)}
    ${jigsawEdge(x, y + 90, x, y, column ? -14 : 0)} Z`;
  return `<svg viewBox="${x} ${y} 100 90" aria-hidden="true" focusable="false">
    <defs><clipPath id="jigsaw-clip-${index}"><path d="${path}"/></clipPath></defs>
    <g clip-path="url(#jigsaw-clip-${index})">
      <path d="M0 0H300V180H0Z" fill="#fff3d4"/>
      <path d="M0 0H300V20H0Z" fill="#d75454"/>
      <path d="M0 160H300V180H0Z" fill="#409d78"/>
      <g fill="#203d51" font-family="monospace" font-size="122" font-weight="bold" text-anchor="middle">
        <text x="50" y="132">4</text><text x="150" y="132">7</text><text x="250" y="132">2</text>
      </g>
    </g>
    <path d="${path}" fill="none" stroke="#203d51" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}

function selectJigsawPiece(piece) {
  selectedPiece = piece;
  for (const other of jigsawTray.children) {
    other.setAttribute("aria-pressed", String(other === piece));
  }
}

function buildJigsaw() {
  for (let index = 0; index < 6; index += 1) {
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "jigsaw-slot";
    slot.dataset.slot = index;
    slot.textContent = index + 1;
    slot.setAttribute("aria-label", `Space ${index + 1}, ${index < 3 ? "top" : "bottom"} row`);
    slot.addEventListener("click", () => placeJigsawPiece(slot));
    jigsawBoard.append(slot);
  }

  const order = [0, 1, 2, 3, 4, 5];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  for (const [position, index] of order.entries()) {
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = "jigsaw-piece";
    piece.dataset.piece = index;
    piece.setAttribute("aria-label", `Piece ${position + 1}`);
    piece.setAttribute("aria-pressed", "false");
    piece.innerHTML = jigsawPicture(index);
    piece.addEventListener("click", () => {
      if (suppressPieceClick) return;
      selectJigsawPiece(piece);
      jigsawMessage.textContent = "Now tap a space for your piece.";
    });
    piece.addEventListener("pointerdown", startJigsawDrag);
    piece.addEventListener("pointermove", moveJigsawDrag);
    piece.addEventListener("pointerup", endJigsawDrag);
    piece.addEventListener("pointercancel", cancelJigsawDrag);
    piece.addEventListener("lostpointercapture", cancelJigsawDrag);
    jigsawTray.append(piece);
  }
}

function placeJigsawPiece(slot) {
  if (!selectedPiece) {
    jigsawMessage.textContent = "Choose a piece first, then tap a space.";
    return;
  }
  if (slot.classList.contains("filled") || slot.dataset.slot !== selectedPiece.dataset.piece) {
    jigsawMessage.textContent = "That piece doesn't fit there. Try another space!";
    return;
  }
  slot.replaceChildren(...selectedPiece.childNodes);
  slot.classList.add("filled");
  slot.setAttribute("aria-label", `Space ${Number(slot.dataset.slot) + 1}, piece in place`);
  selectedPiece.remove();
  selectedPiece = null;
  placedPieces += 1;
  jigsawProgress.textContent = `${placedPieces} of 6 pieces in place`;
  if (placedPieces === 6) {
    jigsawTray.hidden = true;
    jigsawForm.hidden = false;
    jigsawMessage.textContent = "You made the rectangle! Read the number from left to right and type it below.";
  } else {
    jigsawMessage.textContent = "It fits! Choose another piece.";
  }
  slot.focus({ preventScroll: true });
}

function startJigsawDrag(event) {
  if (!event.isPrimary || event.button !== 0 || drag) return;
  const piece = event.currentTarget;
  selectJigsawPiece(piece);
  drag = { piece, pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  piece.setPointerCapture(event.pointerId);
}

function moveJigsawDrag(event) {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 6) return;
  drag.moved = true;
  drag.piece.classList.add("dragging");
  drag.piece.style.transform = `translate(${dx}px, ${dy}px)`;
  for (const slot of jigsawBoard.children) slot.classList.remove("drop-target");
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".jigsaw-slot")?.classList.add("drop-target");
}

function clearJigsawDrag() {
  const current = drag;
  drag = null;
  if (!current) return;
  current.piece.classList.remove("dragging");
  current.piece.style.removeProperty("transform");
  if (current.piece.hasPointerCapture(current.pointerId)) {
    current.piece.releasePointerCapture(current.pointerId);
  }
  for (const slot of jigsawBoard.children) slot.classList.remove("drop-target");
}

function endJigsawDrag(event) {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const moved = drag.moved;
  const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest(".jigsaw-slot");
  clearJigsawDrag();
  if (!moved) return;
  suppressPieceClick = true;
  setTimeout(() => { suppressPieceClick = false; }, 0);
  if (slot) {
    placeJigsawPiece(slot);
  } else {
    jigsawMessage.textContent = "Drop your piece on a space in the rectangle, or tap a space.";
  }
}

function cancelJigsawDrag() {
  if (!drag) return;
  clearJigsawDrag();
  jigsawMessage.textContent = "Drag cancelled. You can also tap a piece then tap a space.";
}

window.addEventListener("resize", cancelJigsawDrag);
window.addEventListener("blur", cancelJigsawDrag);

jigsawForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (placedPieces !== 6) {
    jigsawMessage.textContent = "Fit all six pieces first to read the secret number!";
    return;
  }
  if (jigsawPassword.value.trim() === "472") {
    jigsawScreen.hidden = true;
    document.querySelector("#after-jigsaw-screen").hidden = false;
    document.title = "Puzzle 4 complete!";
    document.querySelector("#after-jigsaw-heading").focus();
  } else {
    jigsawPassword.setAttribute("aria-invalid", "true");
    jigsawPasswordMessage.textContent = "Not quite! Read the three digits from left to right.";
    jigsawPassword.focus();
  }
});

jigsawPassword.addEventListener("input", () => {
  jigsawPassword.removeAttribute("aria-invalid");
  jigsawPasswordMessage.textContent = "";
});

const birthdayScreen = document.querySelector("#birthday-screen");
const birthdayNames = document.querySelector("#birthday-names");
const birthdayCount = document.querySelector("#birthday-count");
const birthdayMessage = document.querySelector("#birthday-message");
const birthdaySelection = new Set();

document.querySelector("#puzzle-six-button").addEventListener("click", () => {
  document.querySelector("#after-runner-screen").hidden = true;
  birthdayScreen.hidden = false;
  document.title = "Puzzle 6: Birthday check";
  document.querySelector("#birthday-heading").focus();
});

for (const button of birthdayNames.children) {
  button.addEventListener("click", () => {
    const person = button.dataset.person;
    if (birthdaySelection.has(person)) {
      birthdaySelection.delete(person);
      button.setAttribute("aria-pressed", "false");
    } else if (birthdaySelection.size < 2) {
      birthdaySelection.add(person);
      button.setAttribute("aria-pressed", "true");
    } else {
      birthdayMessage.textContent = "Choose just two people. Tap a selected name to change your choice.";
      return;
    }
    birthdayCount.textContent = `${birthdaySelection.size} of 2 names selected`;
    birthdayMessage.textContent = "";
  });
}

document.querySelector("#birthday-confirm").addEventListener("click", () => {
  if (birthdaySelection.size !== 2) {
    birthdayMessage.textContent = "Choose two names first, then press Confirm!";
  } else if (birthdaySelection.has("mum") && birthdaySelection.has("grandma")) {
    birthdayScreen.hidden = true;
    document.querySelector("#after-birthday-screen").hidden = false;
    document.title = "Puzzle 6 complete!";
    document.querySelector("#after-birthday-heading").focus();
  } else {
    birthdayMessage.textContent = "Not quite! Tap a selected name to change it, then try again.";
  }
});

const heightScreen = document.querySelector("#height-screen");
const heightNames = document.querySelector("#height-names");
const heightMessage = document.querySelector("#height-message");
let heightSelection = null;

document.querySelector("#puzzle-seven-button").addEventListener("click", () => {
  document.querySelector("#after-birthday-screen").hidden = true;
  heightScreen.hidden = false;
  document.title = "Puzzle 7: Who is taller?";
  document.querySelector("#height-heading").focus();
});

for (const button of heightNames.children) {
  button.addEventListener("click", () => {
    heightSelection = button.dataset.heightPerson;
    for (const other of heightNames.children) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    heightMessage.textContent = "";
  });
}

document.querySelector("#height-confirm").addEventListener("click", () => {
  if (heightSelection === null) {
    heightMessage.textContent = "Choose a name first, then press Confirm!";
  } else if (heightSelection === "james") {
    heightScreen.hidden = true;
    document.querySelector("#after-height-screen").hidden = false;
    document.title = "Puzzle 7 complete!";
    document.querySelector("#after-height-heading").focus();
  } else {
    heightMessage.textContent = "Not quite! Try the other name.";
  }
});

const measurementScreen = document.querySelector("#measurement-screen");
const measurementAnswer = document.querySelector("#measurement-answer");
const measurementMessage = document.querySelector("#measurement-message");
const measurementMinimum = 20;
const measurementMaximum = 40;

document.querySelector("#puzzle-eight-button").addEventListener("click", () => {
  document.querySelector("#after-height-screen").hidden = true;
  measurementScreen.hidden = false;
  document.title = "Puzzle 8: Measure up";
  document.querySelector("#measurement-heading").focus();
});

document.querySelector("#measurement-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = measurementAnswer.value.trim();
  if (!/^\d+(?:[.,]\d+)?$/.test(value)) {
    measurementAnswer.setAttribute("aria-invalid", "true");
    measurementMessage.textContent = "Type just a number in centimetres, then press Confirm.";
    measurementAnswer.focus();
    return;
  }
  const difference = Number(value.replace(",", "."));
  if (difference >= measurementMinimum && difference <= measurementMaximum) {
    measurementAnswer.removeAttribute("aria-invalid");
    measurementScreen.hidden = true;
    document.querySelector("#after-measurement-screen").hidden = false;
    document.title = "Puzzle 8 complete!";
    document.querySelector("#after-measurement-heading").focus();
  } else {
    measurementAnswer.setAttribute("aria-invalid", "true");
    measurementMessage.textContent = "Not quite! Check your measurements without shoes, then take the smaller height away from the bigger height.";
    measurementAnswer.focus();
  }
});

measurementAnswer.addEventListener("input", () => {
  measurementAnswer.removeAttribute("aria-invalid");
  measurementMessage.textContent = "";
});

const benjiPairsScreen = document.querySelector("#benji-pairs-screen");
const benjiPairsGrid = document.querySelector("#benji-pairs-grid");
const benjiPairsConfirm = document.querySelector("#benji-pairs-confirm");
const benjiPairsMessage = document.querySelector("#benji-pairs-message");
const benjiPairsProgress = document.querySelector("#benji-pairs-progress");
let benjiFlippedCards = [];
let benjiMatchedPairs = 0;

const benjiPairPictures = [
  { name: "Reindeer", drawing: oddRounds[1].drawing(false) },
  { name: "Snowflake", drawing: oddRounds[0].drawing(false) },
  {
    name: "Present",
    drawing: `<path d="M17 38H83V89H17Z" fill="#d74549"/>
      <path d="M12 28H88V43H12Z" fill="#ee6868"/>
      <path d="M44 28H56V89H44Z M17 59H83V69H17Z" fill="#ffda84"/>
      <path d="M50 28Q15 28 27 12Q41 3 50 28Q59 3 73 12Q85 28 50 28Z" fill="none" stroke="#ffda84" stroke-width="6"/>`,
  },
  {
    name: "Santa",
    drawing: `<path d="M12 98Q12 65 50 65Q88 65 88 98Z" fill="#d74549"/>
      <circle cx="50" cy="48" r="29" fill="#f3d9b4"/>
      <path d="M21 47Q19 89 50 94Q81 89 79 47L66 59L50 64L34 59Z" fill="#fff9ec"/>
      <path d="M21 32Q24 1 52 5Q77 6 85 29L68 22L74 34Z" fill="#d74549"/>
      <path d="M20 30Q50 22 77 30V42Q50 34 20 42Z" fill="#fff9ec"/>
      <circle cx="85" cy="29" r="9" fill="#fff9ec"/>
      <g fill="#203d51"><circle cx="39" cy="48" r="3"/><circle cx="61" cy="48" r="3"/></g>
      <ellipse cx="50" cy="56" rx="7" ry="5" fill="#eea593"/>
      <path d="M42 70Q50 77 58 70" fill="none" stroke="#d74549" stroke-width="3" stroke-linecap="round"/>`,
  },
];

document.querySelector("#benji-start-button").addEventListener("click", () => {
  benjiWelcomeScreen.hidden = true;
  benjiPairsScreen.hidden = false;
  document.title = "Benji: Puzzle 1 - Match the pairs";
  if (benjiPairsGrid.children.length === 0) buildBenjiPairs();
  document.querySelector("#benji-pairs-heading").focus();
});

function setBenjiCardFace(card, faceUp) {
  card.setAttribute("aria-pressed", String(faceUp));
  card.setAttribute("aria-label", faceUp
    ? `Card ${card.dataset.position}: ${card.dataset.picture}${card.disabled ? ", matched" : ", face up"}`
    : `Card ${card.dataset.position}, face down`);
}

function buildBenjiPairs() {
  const pictures = [...benjiPairPictures, ...benjiPairPictures];
  for (let index = pictures.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [pictures[index], pictures[swap]] = [pictures[swap], pictures[index]];
  }
  for (const [index, picture] of pictures.entries()) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "odd-tile";
    card.dataset.picture = picture.name;
    card.dataset.position = index + 1;
    card.innerHTML = `<span class="odd-card" aria-hidden="true"><span class="odd-card-back">?</span><span class="odd-card-front"><svg viewBox="0 0 100 100" focusable="false">${picture.drawing}</svg></span></span>`;
    setBenjiCardFace(card, false);
    card.addEventListener("click", () => {
      if (benjiFlippedCards.includes(card)) {
        benjiFlippedCards = benjiFlippedCards.filter((flipped) => flipped !== card);
        setBenjiCardFace(card, false);
      } else if (benjiFlippedCards.length < 2) {
        benjiFlippedCards.push(card);
        setBenjiCardFace(card, true);
      } else {
        benjiPairsMessage.textContent = "Press Confirm to check your two cards, or tap a face-up card to change it.";
        return;
      }
      benjiPairsMessage.textContent = "";
    });
    benjiPairsGrid.append(card);
  }
}

benjiPairsConfirm.addEventListener("click", () => {
  if (benjiFlippedCards.length !== 2) {
    benjiPairsMessage.textContent = "Turn over two cards first, then press Confirm!";
    return;
  }
  const [first, second] = benjiFlippedCards;
  if (first.dataset.picture === second.dataset.picture) {
    for (const card of benjiFlippedCards) {
      card.disabled = true;
      card.classList.add("matched");
      setBenjiCardFace(card, true);
    }
    benjiMatchedPairs += 1;
    benjiPairsProgress.textContent = `${benjiMatchedPairs} of 4 pairs found`;
    benjiPairsMessage.textContent = "It's a match! Well done! Find another pair.";
    if (benjiMatchedPairs === 4) {
      benjiPairsConfirm.hidden = true;
      benjiPairsScreen.hidden = true;
      document.querySelector("#benji-after-pairs-screen").hidden = false;
      document.title = "Benji: Puzzle 1 complete!";
      document.querySelector("#benji-after-pairs-heading").focus();
    }
  } else {
    for (const card of benjiFlippedCards) setBenjiCardFace(card, false);
    benjiPairsMessage.textContent = "Not a pair this time! Remember the pictures and try again.";
  }
  benjiFlippedCards = [];
});

const benjiSpellingScreen = document.querySelector("#benji-spelling-screen");
const benjiSpellingAnswer = document.querySelector("#benji-spelling-answer");
const benjiSpellingMessage = document.querySelector("#benji-spelling-message");

document.querySelector("#benji-puzzle-two-button").addEventListener("click", () => {
  document.querySelector("#benji-after-pairs-screen").hidden = true;
  benjiSpellingScreen.hidden = false;
  document.title = "Benji: Puzzle 2 - Spell Christmas";
  document.querySelector("#benji-spelling-heading").focus();
});

document.querySelector("#benji-spelling-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (benjiSpellingAnswer.value.trim().toLowerCase() === "christmas") {
    benjiSpellingAnswer.removeAttribute("aria-invalid");
    benjiSpellingScreen.hidden = true;
    document.querySelector("#benji-after-spelling-screen").hidden = false;
    document.title = "Benji: Puzzle 2 complete!";
    document.querySelector("#benji-after-spelling-heading").focus();
  } else {
    benjiSpellingAnswer.setAttribute("aria-invalid", "true");
    benjiSpellingMessage.textContent = benjiSpellingAnswer.value.trim()
      ? "Not quite! Have another go at spelling Christmas."
      : "Type Christmas in the box first, then press Confirm.";
    benjiSpellingAnswer.focus();
  }
});

benjiSpellingAnswer.addEventListener("input", () => {
  benjiSpellingAnswer.removeAttribute("aria-invalid");
  benjiSpellingMessage.textContent = "";
});

;
/* runner.js */
const runnerScreen = document.querySelector("#runner-screen");
const runnerScene = document.querySelector("#runner-scene");
const runnerSanta = document.querySelector("#santa-jump");
const runnerJump = document.querySelector("#runner-jump");
const runnerStart = document.querySelector("#runner-start");
const runnerOverlay = document.querySelector("#runner-overlay");
const runnerOverlayText = document.querySelector("#runner-overlay-text");
const runnerMessage = document.querySelector("#runner-message");
const runnerTimer = document.querySelector("#runner-timer");
const runnerObstacles = document.querySelector("#runner-obstacles");
const runnerTracks = document.querySelector("#runner-tracks");
const runnerReindeer = document.querySelector("#runner-reindeer");
const runnerPettingArm = document.querySelector(".runner-petting-arm");
const celebrationDuration = 2.8;
const runDuration = 30;
const jumpDuration = 1.3;
const obstacleInterval = 3.6;
const obstacleApproach = 3.2;
let runState = "ready";
let runElapsed = 0;
let runLastFrame = null;
let runFrame = null;
let jumpStarted = null;
let nextObstacle = 4.5;
let obstacleCount = 0;
let runObstacles = [];
let celebrationElapsed = 0;

document.querySelector("#puzzle-five-button").addEventListener("click", () => {
  document.querySelector("#after-jigsaw-screen").hidden = true;
  runnerScreen.hidden = false;
  document.title = "Puzzle 5: Santa Run";
  document.querySelector("#runner-heading").focus();
});

function santaJumpHeight(time) {
  if (jumpStarted === null) return 0;
  const progress = (time - jumpStarted) / jumpDuration;
  return progress >= 0 && progress < 1 ? Math.sin(progress * Math.PI) * 92 : 0;
}

function jumpSanta() {
  if (runState !== "running" || document.hidden) return;
  if (jumpStarted !== null && runElapsed - jumpStarted < jumpDuration) return;
  jumpStarted = runElapsed;
}

function setRunnerControls(enabled) {
  runnerSanta.disabled = !enabled;
  runnerJump.disabled = !enabled;
  runnerScene.classList.toggle("running", enabled);
}

function drawRunner() {
  runnerSanta.style.transform = `translateY(${-santaJumpHeight(runElapsed) / 400 * runnerScene.clientHeight}px)`;
  runnerTracks.innerHTML = Array.from({ length: 7 }, (_, index) => {
    const depth = ((index / 7 + runElapsed * 0.3) % 1);
    const y = 80 + depth * depth * 320;
    const spread = 5 + depth * 60;
    return `<path d="M${150 - spread} ${y}h${3 + depth * 7} M${150 + spread} ${y}h${3 + depth * 7}"/>`;
  }).join("");
  runnerObstacles.innerHTML = runObstacles.map((obstacle) => {
    const progress = 1 + (runElapsed - obstacle.hitTime) / obstacleApproach;
    const scale = 0.08 + Math.max(0, progress) ** 2 * 0.92;
    const y = 70 + Math.max(0, progress) ** 2 * 274;
    const picture = obstacle.kind === "log"
      ? '<rect x="-77" y="-25" width="154" height="25" rx="12" fill="#9a603c" stroke="#633e2b" stroke-width="3"/><ellipse cx="68" cy="-12" rx="9" ry="11" fill="#e1b580" stroke="#633e2b" stroke-width="3"/><path d="M-59 -18H39 M-32 -7H49" stroke="#633e2b" stroke-width="3" stroke-linecap="round"/>'
      : '<path d="M-70 -14Q-35 -27 0 -18T70 -14L83 12Q40 23 0 15T-83 12Z" fill="#248bbd" stroke="#12618e" stroke-width="3"/><path d="M-53 -4Q-25 -13 0 -5T53 -4" fill="none" stroke="#bcecff" stroke-width="4"/>';
    return `<g transform="translate(150 ${y}) scale(${scale})">${picture}</g>`;
  }).join("");
}

function stopRunner(state) {
  runState = state;
  cancelAnimationFrame(runFrame);
  runFrame = null;
  runLastFrame = null;
  setRunnerControls(false);
}

function failRunner(kind) {
  stopRunner("failed");
  runnerOverlayText.textContent = kind === "water" ? "Splash! Try again!" : "Oops, a log! Try again!";
  runnerStart.textContent = "Try again";
  runnerOverlay.hidden = false;
  runnerMessage.textContent = "Try again! Tap Jump just before the log or water reaches Santa.";
  runnerStart.focus({ preventScroll: true });
}

function finishRunner() {
  stopRunner("celebrating");
  celebrationElapsed = 0;
  runnerSanta.style.removeProperty("transform");
  runnerObstacles.replaceChildren();
  runnerReindeer.removeAttribute("hidden");
  runnerScene.classList.add("celebrating");
  runnerJump.hidden = true;
  runnerTimer.textContent = "You made it!";
  runnerMessage.textContent = "Santa found his reindeer! Time for a little pat.";
  runnerScene.scrollIntoView({ block: "nearest" });
  runFrame = requestAnimationFrame(updateRunnerCelebration);
}

function updateRunnerCelebration(timestamp) {
  if (runState !== "celebrating") return;
  if (runLastFrame !== null) celebrationElapsed += Math.min((timestamp - runLastFrame) / 1000, 0.05);
  runLastFrame = timestamp;
  if (celebrationElapsed < celebrationDuration) {
    runFrame = requestAnimationFrame(updateRunnerCelebration);
    return;
  }
  stopRunner("complete");
  runnerScene.classList.remove("celebrating");
  runnerScreen.hidden = true;
  document.querySelector("#after-runner-screen").hidden = false;
  document.title = "Puzzle 5 complete!";
  document.querySelector("#after-runner-heading").focus();
}

function updateRunner(timestamp) {
  if (runState !== "running") return;
  const previous = runElapsed;
  const delta = runLastFrame === null ? 0 : Math.min((timestamp - runLastFrame) / 1000, 0.05);
  runLastFrame = timestamp;
  runElapsed = Math.min(runDuration, runElapsed + delta);
  if (nextObstacle - runElapsed <= obstacleApproach && nextObstacle < runDuration) {
    runObstacles.push({ hitTime: nextObstacle, kind: obstacleCount % 2 === 0 ? "log" : "water" });
    nextObstacle += obstacleInterval;
    obstacleCount += 1;
  }
  for (const obstacle of runObstacles) {
    const start = Math.max(previous, obstacle.hitTime - 0.1);
    const end = Math.min(runElapsed, obstacle.hitTime + 0.1);
    if (start <= end && Math.min(santaJumpHeight(start), santaJumpHeight(end)) < 28) {
      drawRunner();
      failRunner(obstacle.kind);
      return;
    }
  }
  runObstacles = runObstacles.filter((obstacle) => runElapsed < obstacle.hitTime + 0.4);
  const secondsLeft = Math.ceil(runDuration - runElapsed);
  runnerTimer.textContent = `${secondsLeft} ${secondsLeft === 1 ? "second" : "seconds"} to go`;
  drawRunner();
  if (runElapsed >= runDuration) {
    finishRunner();
    return;
  }
  runFrame = requestAnimationFrame(updateRunner);
}

runnerStart.addEventListener("click", () => {
  cancelAnimationFrame(runFrame);
  runState = "running";
  runElapsed = 0;
  runLastFrame = null;
  jumpStarted = null;
  nextObstacle = 4.5;
  obstacleCount = 0;
  runObstacles = [];
  runnerOverlay.hidden = true;
  runnerMessage.textContent = "";
  runnerTimer.textContent = "30 seconds to go";
  setRunnerControls(true);
  drawRunner();
  runnerJump.focus({ preventScroll: true });
  runFrame = requestAnimationFrame(updateRunner);
});

runnerJump.addEventListener("click", jumpSanta);
runnerSanta.addEventListener("click", jumpSanta);
document.addEventListener("keydown", (event) => {
  if (runState !== "running" || runnerScreen.hidden || event.code !== "Space" || event.repeat) return;
  event.preventDefault();
  jumpSanta();
});

document.addEventListener("visibilitychange", () => {
  if (runState !== "running" && runState !== "celebrating") return;
  cancelAnimationFrame(runFrame);
  runLastFrame = null;
  if (document.hidden) {
    runnerScene.classList.remove("running");
    runnerPettingArm.style.animationPlayState = "paused";
    runnerReindeer.style.animationPlayState = "paused";
  } else {
    runnerPettingArm.style.removeProperty("animation-play-state");
    runnerReindeer.style.removeProperty("animation-play-state");
    runnerScene.classList.toggle("running", runState === "running");
    runFrame = requestAnimationFrame(runState === "running" ? updateRunner : updateRunnerCelebration);
  }
});

;
/* finale.js */
const presentScreen = document.querySelector("#present-screen");
const presentAnswer = document.querySelector("#present-answer-text");
const presentMessage = document.querySelector("#present-message");
const finalQuestionScreen = document.querySelector("#final-question-screen");
const finalAnswers = document.querySelector("#final-answers");
const finalMessage = document.querySelector("#final-message");
const congratulationsScreen = document.querySelector("#congratulations-screen");
let finalSelection = null;
let finalPlayer = "James";

document.querySelector("#puzzle-nine-button").addEventListener("click", () => {
  document.querySelector("#after-measurement-screen").hidden = true;
  presentScreen.hidden = false;
  document.title = "Puzzle 9: Your favourite present";
  document.querySelector("#present-heading").focus();
});

document.querySelector("#present-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const letters = presentAnswer.value.match(/\p{L}/gu) || [];
  if (letters.length < 3) {
    presentAnswer.setAttribute("aria-invalid", "true");
    presentMessage.textContent = "Tell me about your present using at least 3 letters.";
    presentAnswer.focus();
    return;
  }
  presentAnswer.removeAttribute("aria-invalid");
  presentScreen.hidden = true;
  document.querySelector("#after-present-screen").hidden = false;
  document.title = "Puzzle 9 complete!";
  document.querySelector("#after-present-heading").focus();
});

presentAnswer.addEventListener("input", () => {
  presentAnswer.removeAttribute("aria-invalid");
  presentMessage.textContent = "";
});

document.querySelector("#final-puzzle-button").addEventListener("click", () => {
  document.querySelector("#after-present-screen").hidden = true;
  showFinalQuestion("James");
});

document.querySelector("#benji-final-puzzle-button").addEventListener("click", () => {
  document.querySelector("#benji-after-missing-screen").hidden = true;
  showFinalQuestion("Benji");
});

function showFinalQuestion(player) {
  finalPlayer = player;
  finalSelection = null;
  for (const answer of finalAnswers.children) answer.setAttribute("aria-pressed", "false");
  finalMessage.textContent = "";
  finalQuestionScreen.hidden = false;
  document.title = `${finalPlayer}: Final puzzle`;
  document.querySelector("#final-question-heading").focus();
}

for (const answer of finalAnswers.children) {
  answer.addEventListener("click", () => {
    finalSelection = answer;
    for (const other of finalAnswers.children) {
      other.setAttribute("aria-pressed", String(other === answer));
    }
    finalMessage.textContent = "";
  });
}

document.querySelector("#final-confirm").addEventListener("click", () => {
  if (finalSelection === null) {
    finalMessage.textContent = "Choose an answer first, then press Confirm!";
    return;
  }
  finalQuestionScreen.hidden = true;
  congratulationsScreen.hidden = false;
  document.title = `Congratulations ${finalPlayer}!`;
  document.querySelector("#congratulations-heading").textContent = `Congratulations ${finalPlayer}`;
  document.querySelector("#unlock-segment-button").textContent = finalPlayer === "Benji"
    ? "Show password part"
    : "Unlock password-segment";
  document.querySelector("#congratulations-heading").focus();
});

document.querySelector("#unlock-segment-button").addEventListener("click", () => {
  congratulationsScreen.hidden = true;
  document.querySelector("#password-segment-screen").hidden = false;
  document.title = `${finalPlayer}: Password segment`;
  const heading = document.querySelector("#password-segment-heading");
  heading.textContent = finalPlayer === "Benji" ? "P L _ _ _ _" : "E A S E";
  heading.classList.toggle("benji-password-part", finalPlayer === "Benji");
  if (finalPlayer === "Benji") heading.setAttribute("aria-label", "P, L, then four blank spaces");
  else heading.setAttribute("aria-label", "E, A, S, E");
  heading.focus();
});

;
/* dress-up.js */
const dressScreen = document.querySelector("#dress-screen");
const dressSanta = document.querySelector("#dress-santa");
const dressPicture = document.querySelector("#dress-picture");
const dressClothing = document.querySelector("#dress-clothing");
const dressTargets = document.querySelector("#dress-targets");
const dressWardrobe = document.querySelector("#dress-wardrobe");
const dressMessage = document.querySelector("#dress-message");
const dressProgress = document.querySelector("#dress-progress");
const dressConfirm = document.querySelector("#dress-confirm");
const dressedItems = new Set();
let selectedClothes = null;
let clothesDrag = null;
let ignoreClothesClick = false;
let dressComplete = false;

const santaClothes = [
  {
    name: "Hat", place: "head", viewBox: "35 0 110 68",
    drawing: '<path d="M55 54Q46 9 86 8Q118 7 132 39L108 30L117 55Z" fill="#d74549"/><path d="M54 49Q90 39 120 49V63Q88 55 54 63Z" fill="#fff9ec"/><circle cx="134" cy="40" r="11" fill="#fff9ec"/>',
  },
  {
    name: "Beard", place: "chin", viewBox: "45 83 90 53",
    drawing: '<path d="M58 86Q51 123 90 137Q129 123 122 86L106 99L90 102L74 99Z" fill="#fff9ec"/><path d="M81 111Q90 122 99 111" fill="none" stroke="#d74549" stroke-width="3" stroke-linecap="round"/>',
  },
  {
    name: "Jumper", place: "body", viewBox: "20 115 140 115",
    drawing: '<path d="M53 122Q90 108 127 122L147 200L130 207L116 157H64L50 207L33 200Z" fill="#d74549"/><path d="M58 128H122L130 220Q90 236 50 220Z" fill="#d74549"/><path d="M34 195L51 200 M129 200L146 195" stroke="#fff9ec" stroke-width="12"/><path d="M53 202H127" stroke="#203d51" stroke-width="12"/><path d="M83 196H97V209H83Z" fill="none" stroke="#ffda84" stroke-width="4"/><path d="M51 218Q90 232 129 218" fill="none" stroke="#fff9ec" stroke-width="12"/>',
  },
  {
    name: "Trousers", place: "legs", viewBox: "40 215 100 80",
    drawing: '<path d="M52 215H128L127 293H98L93 247H87L82 293H53Z" fill="#be353b"/><path d="M90 229V246" stroke="#9e2934" stroke-width="3"/>',
  },
  {
    name: "Boots", place: "feet", viewBox: "30 275 120 50",
    drawing: '<path d="M52 280H82V313H39Q32 300 52 296Z M98 280H128V296Q148 300 141 313H98Z" fill="#203d51"/><path d="M52 281H82 M98 281H128" stroke="#fff9ec" stroke-width="8"/>',
  },
];

document.querySelector("#benji-puzzle-three-button").addEventListener("click", () => {
  document.querySelector("#benji-after-spelling-screen").hidden = true;
  dressScreen.hidden = false;
  document.title = "Benji: Puzzle 3 - Dress up Santa";
  if (!dressWardrobe.children.length) buildDressUp();
  document.querySelector("#dress-heading").focus();
});

function buildDressUp() {
  // Body layers are painted before the beard so clothes work in any placement order.
  for (const name of ["Trousers", "Boots", "Jumper", "Beard", "Hat"]) {
    const item = santaClothes.find((clothes) => clothes.name === name);
    const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    layer.dataset.clothing = name;
    layer.setAttribute("display", "none");
    layer.innerHTML = item.drawing;
    dressClothing.append(layer);
  }
  for (const item of santaClothes) {
    const target = document.createElement("button");
    target.type = "button";
    target.className = "dress-target";
    target.dataset.clothes = item.name;
    target.setAttribute("aria-label", `Santa's ${item.place}`);
    target.addEventListener("click", () => putOnClothes(target));
    dressTargets.append(target);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "dress-item";
    button.dataset.clothes = item.name;
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<svg viewBox="${item.viewBox}" aria-hidden="true" focusable="false">${item.drawing}</svg><span>${item.name}</span>`;
    button.addEventListener("click", () => {
      if (ignoreClothesClick) return;
      selectClothes(button);
      dressMessage.textContent = `Now tap Santa's ${item.place}.`;
    });
    button.addEventListener("pointerdown", startClothesDrag);
    button.addEventListener("pointermove", moveClothesDrag);
    button.addEventListener("pointerup", endClothesDrag);
    button.addEventListener("pointercancel", cancelClothesDrag);
    button.addEventListener("lostpointercapture", cancelClothesDrag);
    dressWardrobe.append(button);
  }
}

function selectClothes(button) {
  selectedClothes = button;
  for (const item of dressWardrobe.children) {
    item.setAttribute("aria-pressed", String(item === button));
  }
}

function putOnClothes(target) {
  if (dressComplete) return;
  if (!selectedClothes) {
    dressMessage.textContent = "Choose some clothes first!";
    return;
  }
  const name = selectedClothes.dataset.clothes;
  if (target.dataset.clothes !== name) {
    dressMessage.textContent = "Try another spot on Santa!";
    return;
  }
  dressClothing.querySelector(`[data-clothing="${name}"]`).removeAttribute("display");
  dressedItems.add(name);
  selectedClothes.disabled = true;
  selectedClothes.classList.add("placed");
  selectedClothes.setAttribute("aria-pressed", "false");
  selectedClothes = null;
  dressProgress.textContent = `${dressedItems.size} of 5 clothes in place`;
  dressPicture.setAttribute("aria-label", `Santa wearing ${Array.from(dressedItems).join(", ")}`);
  dressMessage.textContent = dressedItems.size === 5
    ? "Santa is dressed! Press Confirm."
    : "Perfect fit! Choose some more clothes.";
  target.focus({ preventScroll: true });
}

function startClothesDrag(event) {
  if (!event.isPrimary || event.button !== 0 || clothesDrag || dressComplete) return;
  selectClothes(event.currentTarget);
  clothesDrag = {
    button: event.currentTarget, id: event.pointerId,
    x: event.clientX, y: event.clientY, moved: false,
  };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function moveClothesDrag(event) {
  if (!clothesDrag || clothesDrag.id !== event.pointerId) return;
  const dx = event.clientX - clothesDrag.x;
  const dy = event.clientY - clothesDrag.y;
  if (!clothesDrag.moved && Math.hypot(dx, dy) < 6) return;
  clothesDrag.moved = true;
  clothesDrag.button.classList.add("dragging");
  clothesDrag.button.style.transform = `translate(${dx}px, ${dy}px)`;
  for (const target of dressTargets.children) target.classList.remove("drop-target");
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".dress-target")?.classList.add("drop-target");
}

function clearClothesDrag() {
  const previous = clothesDrag;
  clothesDrag = null;
  if (!previous) return;
  previous.button.style.removeProperty("transform");
  previous.button.classList.remove("dragging");
  if (previous.button.hasPointerCapture(previous.id)) previous.button.releasePointerCapture(previous.id);
  for (const target of dressTargets.children) target.classList.remove("drop-target");
}

function endClothesDrag(event) {
  if (!clothesDrag || clothesDrag.id !== event.pointerId) return;
  const moved = clothesDrag.moved;
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".dress-target");
  clearClothesDrag();
  if (!moved) return;
  ignoreClothesClick = true;
  setTimeout(() => { ignoreClothesClick = false; }, 0);
  if (target) {
    putOnClothes(target);
  } else {
    dressMessage.textContent = "Drop the clothes on Santa, or tap where they go.";
  }
}

function cancelClothesDrag() {
  if (!clothesDrag) return;
  clearClothesDrag();
  dressMessage.textContent = "Drag cancelled. You can tap the clothes, then tap Santa instead.";
}

window.addEventListener("resize", cancelClothesDrag);
window.addEventListener("blur", cancelClothesDrag);

dressConfirm.addEventListener("click", () => {
  if (dressedItems.size !== santaClothes.length) {
    dressMessage.textContent = "Santa still needs all five things! Keep dressing him.";
    return;
  }
  if (dressComplete) return;
  dressComplete = true;
  dressConfirm.disabled = true;
  for (const target of dressTargets.children) target.disabled = true;
  dressSanta.classList.add("relieved");
  dressPicture.setAttribute("aria-label", "Santa is fully dressed and smiling with relief");
  dressMessage.textContent = "Phew! That's better!";
  setTimeout(() => {
    dressScreen.hidden = true;
    document.querySelector("#benji-after-dress-screen").hidden = false;
    document.title = "Benji: Puzzle 3 complete!";
    document.querySelector("#benji-after-dress-heading").focus();
  }, 2200);
});

;
/* reindeer.js */
const feedScreen = document.querySelector("#feed-screen");
const feedName = document.querySelector("#feed-name");
const reindeerPen = document.querySelector("#reindeer-pen");
const feedAppetite = document.querySelector("#feed-appetite");
const feedMeter = document.querySelector("#feed-meter");
const feedProgress = document.querySelector("#feed-progress");
const feedCarrot = document.querySelector("#feed-carrot");
const feedNext = document.querySelector("#feed-next");
const feedMessage = document.querySelector("#feed-message");
const santaReindeer = [
  { name: "Dasher", carrots: 2 },
  { name: "Dancer", carrots: 3 },
  { name: "Prancer", carrots: 2 },
  { name: "Vixen", carrots: 4 },
  { name: "Comet", carrots: 3 },
  { name: "Cupid", carrots: 5 },
  { name: "Donner", carrots: 4 },
  { name: "Blitzen", carrots: 5 },
  { name: "Rudolph", carrots: 3 },
];
let feedingIndex = 0;
let carrotsEaten = 0;

document.querySelector("#benji-puzzle-four-button").addEventListener("click", () => {
  document.querySelector("#benji-after-dress-screen").hidden = true;
  feedScreen.hidden = false;
  document.title = "Benji: Puzzle 4 - Feed the reindeer";
  showHungryReindeer();
  document.querySelector("#feed-heading").focus();
});

function drawFeedingReindeer() {
  const reindeer = santaReindeer[feedingIndex];
  const fed = carrotsEaten === reindeer.carrots;
  const bodyWidth = 41 + reindeer.carrots * 7;
  const bodyHeight = 24 + reindeer.carrots * 4;
  reindeerPen.classList.toggle("fed", fed);
  reindeerPen.innerHTML = `<svg viewBox="0 0 340 260" role="img" aria-label="${reindeer.name}${reindeer.name === "Rudolph" ? ", with a red nose" : ""}, ${fed ? "happily fed" : "waiting for carrots"}">
    <ellipse cx="176" cy="239" rx="113" ry="9" fill="#061d3350"/>
    <g fill="#815334">
      <path d="M142 166H155V234H140Z M215 166H228L233 234H218Z"/>
      <path class="reindeer-tail" d="M${188 + bodyWidth} 142Q${223 + bodyWidth} 116 ${212 + bodyWidth} 147L${188 + bodyWidth} 157Z"/>
    </g>
    <ellipse cx="190" cy="159" rx="${bodyWidth}" ry="${bodyHeight}" fill="#ba8353"/>
    <path d="M100 97Q92 137 123 180L150 163L137 95Z" fill="#ba8353"/>
    <g class="reindeer-head">
      <g fill="none" stroke="#815334" stroke-width="7" stroke-linecap="round">
        <path d="M101 68L83 19 M90 39L72 33 M87 30L96 15 M128 68L145 19 M138 39L158 32 M141 28L132 14"/>
      </g>
      <ellipse cx="88" cy="76" rx="20" ry="11" fill="#ba8353" transform="rotate(25 88 76)"/>
      <ellipse cx="143" cy="76" rx="20" ry="11" fill="#ba8353" transform="rotate(-25 143 76)"/>
      <ellipse cx="115" cy="88" rx="30" ry="34" fill="#ce9a68"/>
      <ellipse cx="114" cy="108" rx="22" ry="14" fill="#f3d9b4"/>
      ${fed
        ? '<path d="M99 85Q104 92 109 85 M122 85Q127 92 132 85" fill="none" stroke="#203d51" stroke-width="3" stroke-linecap="round"/>'
        : '<g fill="#203d51"><circle cx="104" cy="87" r="3.5"/><circle cx="127" cy="87" r="3.5"/></g>'}
      <ellipse cx="114" cy="102" rx="10" ry="7" fill="${reindeer.name === "Rudolph" ? "#f45151" : "#50372c"}"/>
      <path d="M106 115Q114 122 122 115" fill="none" stroke="#815334" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <path d="M99 132L140 137" stroke="#d74549" stroke-width="10"/>
    <circle cx="121" cy="140" r="7" fill="#ffda84"/>
    <path d="M138 234H158 M215 234H236" stroke="#203d51" stroke-width="9" stroke-linecap="round"/>
    ${carrotsEaten > 0 ? '<g class="reindeer-meal"><path d="M66 125L103 113L76 141Z" fill="#eb973e"/><path d="M71 128L57 118 M71 128L54 132" fill="none" stroke="#76ddba" stroke-width="5" stroke-linecap="round"/></g>' : ""}
    ${fed ? '<path class="reindeer-heart" d="M244 55C221 31 258 26 257 48C270 24 293 48 244 79Z"/>' : ""}
  </svg>`;
}

function showHungryReindeer() {
  const reindeer = santaReindeer[feedingIndex];
  carrotsEaten = 0;
  feedName.textContent = `${feedingIndex + 1} of 9: ${reindeer.name}`;
  feedAppetite.textContent = `0 of ${reindeer.carrots} carrots eaten`;
  feedMeter.max = reindeer.carrots;
  feedMeter.value = 0;
  feedCarrot.hidden = false;
  feedNext.hidden = true;
  feedMessage.textContent = "";
  drawFeedingReindeer();
}

feedCarrot.addEventListener("click", () => {
  const reindeer = santaReindeer[feedingIndex];
  if (carrotsEaten >= reindeer.carrots) return;
  carrotsEaten += 1;
  feedMeter.value = carrotsEaten;
  feedAppetite.textContent = `${carrotsEaten} of ${reindeer.carrots} carrots eaten`;
  drawFeedingReindeer();
  if (carrotsEaten === reindeer.carrots) {
    feedProgress.textContent = `${feedingIndex + 1} of 9 reindeer fed`;
    feedCarrot.hidden = true;
    feedNext.hidden = false;
    feedNext.textContent = feedingIndex === santaReindeer.length - 1 ? "All done!" : "Next reindeer";
    feedMessage.textContent = `Yum! ${reindeer.name} is full and happy!`;
    feedNext.focus({ preventScroll: true });
  } else {
    feedMessage.textContent = `Crunch! ${reindeer.name} would like another carrot!`;
  }
});

feedNext.addEventListener("click", () => {
  if (carrotsEaten !== santaReindeer[feedingIndex].carrots) return;
  if (feedingIndex === santaReindeer.length - 1) {
    feedScreen.hidden = true;
    document.querySelector("#benji-after-feed-screen").hidden = false;
    document.title = "Benji: Puzzle 4 complete!";
    document.querySelector("#benji-after-feed-heading").focus();
    return;
  }
  feedingIndex += 1;
  showHungryReindeer();
  feedName.focus({ preventScroll: true });
});

;
/* present-catch.js */
const catchScreen = document.querySelector("#catch-screen");
const catchScene = document.querySelector("#catch-scene");
const catchSleigh = document.querySelector("#catch-sleigh");
const catchPresents = document.querySelector("#catch-presents");
const catchStartPanel = document.querySelector("#catch-start-panel");
const catchProgress = document.querySelector("#catch-progress");
const catchMessage = document.querySelector("#catch-message");
const catchReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const catchGoal = 8;
const catchFallDuration = 6;
const catchDropInterval = 2.2;
let catchActive = false;
let catchElapsed = 0;
let catchLastFrame = null;
let catchFrame = null;
let catchNextDrop = 0;
let catchReturned = 0;
let catchDropCount = 0;
let fallingPresents = [];

document.querySelector("#benji-puzzle-five-button").addEventListener("click", () => {
  document.querySelector("#benji-after-feed-screen").hidden = true;
  catchScreen.hidden = false;
  document.title = "Benji: Puzzle 5 - Santa's presents";
  drawCatchSleigh();
  document.querySelector("#catch-heading").focus();
});

function drawCatchSleigh() {
  const progress = catchReducedMotion.matches ? 0.5 : (Math.sin(catchElapsed * 1.2) + 1) / 2;
  const left = (catchScene.clientWidth - 160) * progress;
  catchSleigh.style.transform = `translateX(${left}px)`;
  return left;
}

function dropCatchPresent(sleighLeft) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "catch-present";
  button.setAttribute("aria-label", `Return present ${++catchDropCount} to Santa`);
  const colors = ["#ee6868", "#76ddba", "#c6a5ff", "#69cfff"];
  const color = colors[(catchDropCount - 1) % colors.length];
  button.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <path d="M17 38H83V89H17Z" fill="${color}"/>
    <path d="M12 28H88V43H12Z" fill="${color}" stroke="#fff3d4" stroke-width="2"/>
    <path d="M44 28H56V89H44Z M17 59H83V69H17Z" fill="#ffda84"/>
    <path d="M50 28Q15 28 27 12Q41 3 50 28Q59 3 73 12Q85 28 50 28Z" fill="none" stroke="#ffda84" stroke-width="6"/>
  </svg>`;
  const present = {
    button,
    x: (sleighLeft + 70) / catchScene.clientWidth,
    droppedAt: catchElapsed,
    returningAt: null,
    returnY: 0,
  };
  button.addEventListener("click", () => returnCatchPresent(present));
  fallingPresents.push(present);
  catchPresents.append(button);
}

function returnCatchPresent(present) {
  if (!catchActive || present.returningAt !== null || catchReturned >= catchGoal) return;
  present.returnY = catchPresentY(present);
  present.returningAt = catchElapsed;
  present.button.disabled = true;
  present.button.classList.add("returning");
  catchReturned += 1;
  catchProgress.textContent = `${catchReturned} of ${catchGoal} presents returned`;
  catchMessage.textContent = catchReturned === catchGoal
    ? "You got all eight! Back to Santa they go!"
    : "Whoosh! Back to Santa!";
  if (catchReturned === catchGoal) {
    for (const other of fallingPresents) {
      if (other.returningAt === null) other.button.disabled = true;
    }
  }
}

function catchPresentY(present) {
  const progress = (catchElapsed - present.droppedAt) / catchFallDuration;
  return 80 + progress * (catchScene.clientHeight - 80);
}

function finishPresentCatch() {
  catchActive = false;
  catchLastFrame = null;
  catchFrame = null;
  catchPresents.replaceChildren();
  fallingPresents = [];
  catchScreen.hidden = true;
  document.querySelector("#benji-after-catch-screen").hidden = false;
  document.title = "Benji: Puzzle 5 complete!";
  document.querySelector("#benji-after-catch-heading").focus();
}

function updatePresentCatch(timestamp) {
  if (!catchActive) return;
  const delta = catchLastFrame === null ? 0 : Math.min((timestamp - catchLastFrame) / 1000, 0.05);
  catchLastFrame = timestamp;
  catchElapsed += delta;
  const sleighLeft = drawCatchSleigh();
  if (catchReturned < catchGoal && catchElapsed >= catchNextDrop) {
    dropCatchPresent(sleighLeft);
    catchNextDrop = catchElapsed + catchDropInterval;
  }

  const width = catchScene.clientWidth;
  for (const present of fallingPresents) {
    let x = Math.max(4, Math.min(width - 76, present.x * width - 36));
    let y = catchPresentY(present);
    let scale = 1;
    if (present.returningAt !== null) {
      const progress = Math.min(1, (catchElapsed - present.returningAt) / (catchReducedMotion.matches ? 0.1 : 0.45));
      x += (sleighLeft + 35 - x) * progress;
      y = present.returnY + (20 - present.returnY) * progress;
      scale = 1 - progress * 0.7;
      if (progress === 1) present.button.remove();
    } else if (catchElapsed - present.droppedAt >= catchFallDuration) {
      present.button.remove();
    }
    present.button.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }
  fallingPresents = fallingPresents.filter((present) => present.button.isConnected);
  if (catchReturned === catchGoal && fallingPresents.every((present) => present.returningAt === null)) {
    finishPresentCatch();
    return;
  }
  catchFrame = requestAnimationFrame(updatePresentCatch);
}

document.querySelector("#catch-start").addEventListener("click", () => {
  if (catchActive) return;
  catchActive = true;
  catchStartPanel.hidden = true;
  catchLastFrame = null;
  catchFrame = requestAnimationFrame(updatePresentCatch);
});

document.addEventListener("visibilitychange", () => {
  if (!catchActive) return;
  cancelAnimationFrame(catchFrame);
  catchLastFrame = null;
  if (!document.hidden) catchFrame = requestAnimationFrame(updatePresentCatch);
});

;
/* number-order.js */
const numberOrderScreen = document.querySelector("#number-order-screen");
const numberOrderSlots = document.querySelector("#number-order-slots");
const numberOrderTray = document.querySelector("#number-order-tray");
const numberOrderMessage = document.querySelector("#number-order-message");
const orderedNumbers = Array(10).fill(null);
let selectedNumber = null;
let numberDrag = null;
let ignoreNumberClick = false;

document.querySelector("#benji-puzzle-six-button").addEventListener("click", () => {
  document.querySelector("#benji-after-catch-screen").hidden = true;
  numberOrderScreen.hidden = false;
  document.title = "Benji: Puzzle 6 - Numbers in order";
  if (!numberOrderSlots.children.length) buildNumberOrder();
  document.querySelector("#number-order-heading").focus();
});

function buildNumberOrder() {
  for (let index = 0; index < 10; index += 1) {
    const slot = createNumberTile();
    slot.classList.add("number-order-slot");
    slot.addEventListener("click", () => {
      if (ignoreNumberClick) return;
      if (selectedNumber !== null) placeNumber(index);
      else if (orderedNumbers[index] !== null) selectNumber(orderedNumbers[index]);
      else numberOrderMessage.textContent = "Choose a number first!";
    });
    numberOrderSlots.append(slot);
  }
  const numbers = Array.from({ length: 10 }, (_, index) => index + 1);
  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[swap]] = [numbers[swap], numbers[index]];
  }
  for (const number of numbers) {
    const tile = createNumberTile();
    tile.dataset.number = number;
    tile.textContent = number;
    tile.setAttribute("aria-label", `Number ${number}`);
    tile.addEventListener("click", () => {
      if (!ignoreNumberClick) selectNumber(number);
    });
    numberOrderTray.append(tile);
  }
  renderNumberOrder();
}

function createNumberTile() {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "number-order-tile";
  tile.addEventListener("pointerdown", startNumberDrag);
  tile.addEventListener("pointermove", moveNumberDrag);
  tile.addEventListener("pointerup", endNumberDrag);
  tile.addEventListener("pointercancel", cancelNumberDrag);
  tile.addEventListener("lostpointercapture", cancelNumberDrag);
  return tile;
}

function renderNumberOrder() {
  for (const [index, slot] of Array.from(numberOrderSlots.children).entries()) {
    const number = orderedNumbers[index];
    slot.textContent = number === null ? "+" : number;
    slot.setAttribute("aria-label", `Space ${index + 1}${number === null ? ", empty" : `, number ${number}`}`);
    if (number === null) delete slot.dataset.number;
    else slot.dataset.number = number;
  }
  for (const tile of numberOrderTray.children) {
    tile.hidden = orderedNumbers.includes(Number(tile.dataset.number));
  }
  for (const tile of numberOrderScreen.querySelectorAll(".number-order-tile")) {
    tile.setAttribute("aria-pressed", String(selectedNumber !== null && Number(tile.dataset.number) === selectedNumber));
  }
}

function selectNumber(number) {
  selectedNumber = number;
  renderNumberOrder();
  numberOrderMessage.textContent = `Number ${number}. Choose a space!`;
}

function placeNumber(index) {
  const origin = orderedNumbers.indexOf(selectedNumber);
  if (origin !== -1) orderedNumbers[origin] = orderedNumbers[index];
  orderedNumbers[index] = selectedNumber;
  selectedNumber = null;
  renderNumberOrder();
  numberOrderSlots.children[index].focus({ preventScroll: true });
  numberOrderMessage.textContent = orderedNumbers.every((number) => number !== null)
    ? "All ten in place! Press Confirm."
    : "Keep going! You can move any number again.";
}

function startNumberDrag(event) {
  if (!event.isPrimary || event.button !== 0 || numberDrag || !event.currentTarget.dataset.number) return;
  numberDrag = {
    button: event.currentTarget, id: event.pointerId,
    number: Number(event.currentTarget.dataset.number),
    x: event.clientX, y: event.clientY, moved: false,
  };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function moveNumberDrag(event) {
  if (!numberDrag || numberDrag.id !== event.pointerId) return;
  const dx = event.clientX - numberDrag.x;
  const dy = event.clientY - numberDrag.y;
  if (!numberDrag.moved && Math.hypot(dx, dy) < 6) return;
  if (!numberDrag.moved) selectNumber(numberDrag.number);
  numberDrag.moved = true;
  numberDrag.button.classList.add("number-order-dragging");
  numberDrag.button.style.transform = `translate(${dx}px, ${dy}px)`;
}

function clearNumberDrag() {
  const previous = numberDrag;
  numberDrag = null;
  if (!previous) return;
  previous.button.style.removeProperty("transform");
  previous.button.classList.remove("number-order-dragging");
  if (previous.button.hasPointerCapture(previous.id)) previous.button.releasePointerCapture(previous.id);
}

function endNumberDrag(event) {
  if (!numberDrag || numberDrag.id !== event.pointerId) return;
  const moved = numberDrag.moved;
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".number-order-slot");
  clearNumberDrag();
  if (!moved) return;
  ignoreNumberClick = true;
  setTimeout(() => { ignoreNumberClick = false; }, 0);
  if (target) placeNumber(Array.from(numberOrderSlots.children).indexOf(target));
  else numberOrderMessage.textContent = "Drop the number in a space, or tap a space instead.";
}

function cancelNumberDrag() {
  if (!numberDrag) return;
  clearNumberDrag();
  numberOrderMessage.textContent = "Drag cancelled. Tap a space to place your number.";
}

window.addEventListener("resize", cancelNumberDrag);
window.addEventListener("blur", cancelNumberDrag);

document.querySelector("#number-order-confirm").addEventListener("click", () => {
  if (orderedNumbers.some((number) => number === null)) {
    numberOrderMessage.textContent = "Put all ten numbers in the spaces first!";
    return;
  }
  if (!orderedNumbers.every((number, index) => number === index + 1)) {
    numberOrderMessage.textContent = "Not quite! Count from 1 to 10 and try moving the numbers.";
    return;
  }
  numberOrderScreen.hidden = true;
  document.querySelector("#benji-after-numbers-screen").hidden = false;
  document.title = "Benji: Puzzle 6 complete!";
  document.querySelector("#benji-after-numbers-heading").focus();
});

;
/* packing.js */
const packingScreen = document.querySelector("#packing-screen");
const packingTray = document.querySelector("#packing-tray");
const packingSides = document.querySelectorAll(".packing-side");
const packingMessage = document.querySelector("#packing-message");
const packingProgress = document.querySelector("#packing-progress");
let selectedPackingToy = null;
let packingDrag = null;
let ignorePackingClick = false;
let packedToyCount = 0;

const packingDrawings = [
  {
    name: "car",
    drawing: '<path d="M12 52L26 48L36 28H65L80 49L91 53V74H10Z" fill="currentColor"/><path d="M40 34H49V48H32Z M55 34H62L73 48H55Z" fill="#d9f4ff"/><circle cx="29" cy="73" r="11" fill="#243648"/><circle cx="74" cy="73" r="11" fill="#243648"/><circle cx="29" cy="73" r="5" fill="#fff9ec"/><circle cx="74" cy="73" r="5" fill="#fff9ec"/>',
  },
  {
    name: "balloon",
    drawing: '<path d="M50 61Q33 74 50 82Q61 89 46 96" fill="none" stroke="#243648" stroke-width="3"/><ellipse cx="50" cy="32" rx="26" ry="29" fill="currentColor"/><path d="M50 57L44 65H56Z" fill="currentColor"/><path d="M34 22Q35 15 42 13" fill="none" stroke="#fff9ec" stroke-width="5" stroke-linecap="round"/>',
  },
  {
    name: "dinosaur",
    drawing: '<path d="M20 53L8 37L10 65Q17 77 30 77L32 91H43L45 77H60L63 91H74L72 66L76 39H91V18Q78 7 67 19L57 47Q35 37 20 53Z" fill="currentColor"/><path d="M24 48L25 35L37 43L42 30L51 43" fill="currentColor" stroke="#243648" stroke-width="2"/><circle cx="79" cy="23" r="3" fill="#243648"/><path d="M81 34H91" stroke="#243648" stroke-width="2"/>',
  },
];

document.querySelector("#benji-puzzle-seven-button").addEventListener("click", () => {
  document.querySelector("#benji-after-numbers-screen").hidden = true;
  packingScreen.hidden = false;
  document.title = "Benji: Puzzle 7 - Pack Santa's presents";
  if (!packingTray.children.length) buildPackingToys();
  document.querySelector("#packing-heading").focus();
});

function buildPackingToys() {
  const toys = ["Red", "Blue"].flatMap((color) => packingDrawings.map((toy) => ({ ...toy, color })));
  for (let index = toys.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [toys[index], toys[swap]] = [toys[swap], toys[index]];
  }
  for (const toy of toys) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "packing-toy";
    button.dataset.color = toy.color;
    button.setAttribute("aria-label", `${toy.color} ${toy.name}`);
    button.setAttribute("aria-pressed", "false");
    button.style.color = toy.color === "Red" ? "#d92e47" : "#166dd4";
    button.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${toy.drawing}</svg>`;
    button.addEventListener("click", () => {
      if (!ignorePackingClick) selectPackingToy(button);
    });
    button.addEventListener("pointerdown", startPackingDrag);
    button.addEventListener("pointermove", movePackingDrag);
    button.addEventListener("pointerup", endPackingDrag);
    button.addEventListener("pointercancel", cancelPackingDrag);
    button.addEventListener("lostpointercapture", cancelPackingDrag);
    packingTray.append(button);
  }
}

function selectPackingToy(button) {
  selectedPackingToy = button;
  for (const toy of packingTray.children) toy.setAttribute("aria-pressed", String(toy === button));
  packingMessage.textContent = `${button.getAttribute("aria-label")}. Choose its side!`;
}

function packToy(side) {
  if (!selectedPackingToy) {
    packingMessage.textContent = "Choose a toy first!";
    return;
  }
  if (selectedPackingToy.dataset.color !== side.dataset.color) {
    packingMessage.textContent = "Try the other side! Match the toy's colour.";
    return;
  }
  const picture = selectedPackingToy.querySelector("svg").cloneNode(true);
  picture.style.color = selectedPackingToy.style.color;
  side.querySelector(".packing-packed").append(picture);
  selectedPackingToy.hidden = true;
  selectedPackingToy.disabled = true;
  selectedPackingToy.setAttribute("aria-pressed", "false");
  selectedPackingToy = null;
  packedToyCount += 1;
  packingProgress.textContent = `${packedToyCount} of 6 toys packed`;
  packingMessage.textContent = packedToyCount === 6
    ? "All packed! Press Confirm."
    : "That's the right side! Choose another toy.";
  side.focus({ preventScroll: true });
}

for (const side of packingSides) side.addEventListener("click", () => {
  if (!ignorePackingClick) packToy(side);
});

function startPackingDrag(event) {
  if (!event.isPrimary || event.button !== 0 || packingDrag) return;
  packingDrag = {
    button: event.currentTarget, id: event.pointerId,
    x: event.clientX, y: event.clientY, moved: false,
  };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function movePackingDrag(event) {
  if (!packingDrag || packingDrag.id !== event.pointerId) return;
  const dx = event.clientX - packingDrag.x;
  const dy = event.clientY - packingDrag.y;
  if (!packingDrag.moved && Math.hypot(dx, dy) < 6) return;
  if (!packingDrag.moved) selectPackingToy(packingDrag.button);
  packingDrag.moved = true;
  packingDrag.button.classList.add("packing-dragging");
  packingDrag.button.style.transform = `translate(${dx}px, ${dy}px)`;
  for (const side of packingSides) side.classList.remove("packing-drop-target");
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".packing-side")?.classList.add("packing-drop-target");
}

function clearPackingDrag() {
  const previous = packingDrag;
  packingDrag = null;
  if (!previous) return;
  previous.button.style.removeProperty("transform");
  previous.button.classList.remove("packing-dragging");
  if (previous.button.hasPointerCapture(previous.id)) previous.button.releasePointerCapture(previous.id);
  for (const side of packingSides) side.classList.remove("packing-drop-target");
}

function endPackingDrag(event) {
  if (!packingDrag || packingDrag.id !== event.pointerId) return;
  const moved = packingDrag.moved;
  const side = document.elementFromPoint(event.clientX, event.clientY)?.closest(".packing-side");
  clearPackingDrag();
  if (!moved) return;
  ignorePackingClick = true;
  setTimeout(() => { ignorePackingClick = false; }, 0);
  if (side) packToy(side);
  else packingMessage.textContent = "Drop the toy on a side, or tap its side instead.";
}

function cancelPackingDrag() {
  if (!packingDrag) return;
  clearPackingDrag();
  packingMessage.textContent = "Drag cancelled. Tap a side to pack your toy.";
}

window.addEventListener("resize", cancelPackingDrag);
window.addEventListener("blur", cancelPackingDrag);

document.querySelector("#packing-confirm").addEventListener("click", () => {
  if (packedToyCount !== 6) {
    packingMessage.textContent = "Pack all six toys first!";
    return;
  }
  packingScreen.hidden = true;
  document.querySelector("#benji-after-packing-screen").hidden = false;
  document.title = "Benji: Puzzle 7 complete!";
  document.querySelector("#benji-after-packing-heading").focus();
});

;
/* cookies.js */
const cookiesScreen = document.querySelector("#cookies-screen");
const cookiePlates = document.querySelectorAll(".cookie-plate");
const cookiesMessage = document.querySelector("#cookies-message");
const sharingCookies = [];
let cookieDrag = null;
let ignoreCookieClick = false;

document.querySelector("#benji-puzzle-eight-button").addEventListener("click", () => {
  document.querySelector("#benji-after-packing-screen").hidden = true;
  cookiesScreen.hidden = false;
  document.title = "Benji: Puzzle 8 - Share the cookies";
  if (!sharingCookies.length) buildSharingCookies();
  document.querySelector("#cookies-heading").focus();
});

function buildSharingCookies() {
  for (let index = 0; index < 10; index += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cookie-piece";
    button.innerHTML = `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <circle cx="30" cy="30" r="26" fill="#dca15b" stroke="#996032" stroke-width="3"/>
      <g fill="#59382c"><circle cx="20" cy="17" r="4"/><circle cx="39" cy="22" r="4"/>
      <circle cx="27" cy="32" r="4"/><circle cx="17" cy="41" r="3"/><circle cx="39" cy="42" r="4"/></g>
    </svg>`;
    const cookie = { button, plate: index < 2 ? 0 : 1 };
    button.addEventListener("click", () => {
      if (!ignoreCookieClick) moveSharingCookie(cookie, 1 - cookie.plate);
    });
    button.addEventListener("pointerdown", (event) => startCookieDrag(event, cookie));
    button.addEventListener("pointermove", moveCookieDrag);
    button.addEventListener("pointerup", endCookieDrag);
    button.addEventListener("pointercancel", cancelCookieDrag);
    button.addEventListener("lostpointercapture", cancelCookieDrag);
    sharingCookies.push(cookie);
  }
  renderSharingCookies();
}

function drawSharingReindeer(name, happy) {
  return `<svg viewBox="0 0 140 120" role="img" aria-label="${name}, ${happy ? "happy" : "waiting for a fair share"}">
    <g fill="none" stroke="#a97850" stroke-width="6" stroke-linecap="round">
      <path d="M47 48L30 8 M37 26L21 23 M34 17L43 7 M93 48L110 8 M103 26L119 23 M106 17L97 7"/>
    </g>
    <ellipse cx="32" cy="52" rx="22" ry="12" fill="#ba8353" transform="rotate(25 32 52)"/>
    <ellipse cx="108" cy="52" rx="22" ry="12" fill="#ba8353" transform="rotate(-25 108 52)"/>
    <ellipse cx="70" cy="74" rx="35" ry="39" fill="#ce9a68"/>
    <ellipse cx="70" cy="94" rx="25" ry="17" fill="#f3d9b4"/>
    <g fill="#203d51"><circle cx="56" cy="70" r="4"/><circle cx="84" cy="70" r="4"/></g>
    <ellipse cx="70" cy="86" rx="11" ry="7" fill="#50372c"/>
    <path d="${happy ? "M58 98Q70 113 82 98" : "M58 105Q70 94 82 105"}" fill="none" stroke="#815334" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function renderSharingCookies() {
  const leftCount = sharingCookies.filter((cookie) => cookie.plate === 0).length;
  const happy = leftCount === sharingCookies.length / 2;
  for (const cookie of sharingCookies) {
    const name = cookie.plate === 0 ? "Dasher" : "Dancer";
    cookie.button.setAttribute("aria-label", `Move cookie to ${cookie.plate === 0 ? "Dancer" : "Dasher"}'s plate`);
    if (cookie.button.parentElement !== cookiePlates[cookie.plate]) cookiePlates[cookie.plate].append(cookie.button);
    cookie.button.title = `Cookie on ${name}'s plate`;
  }
  document.querySelector("#cookie-count-left").textContent = `${leftCount} ${leftCount === 1 ? "cookie" : "cookies"}`;
  const rightCount = sharingCookies.length - leftCount;
  document.querySelector("#cookie-count-right").textContent = `${rightCount} ${rightCount === 1 ? "cookie" : "cookies"}`;
  document.querySelector("#cookie-dasher").innerHTML = drawSharingReindeer("Dasher", happy);
  document.querySelector("#cookie-dancer").innerHTML = drawSharingReindeer("Dancer", happy);
}

function moveSharingCookie(cookie, plate) {
  if (cookie.plate === plate) {
    cookiesMessage.textContent = "Move a cookie to the other plate to share it.";
    return;
  }
  cookie.plate = plate;
  renderSharingCookies();
  cookie.button.focus({ preventScroll: true });
  const equal = sharingCookies.filter((item) => item.plate === 0).length === sharingCookies.length / 2;
  cookiesMessage.textContent = equal
    ? "The same number each! Both reindeer are happy. Press Confirm."
    : "Keep sharing until both plates have the same number.";
}

function startCookieDrag(event, cookie) {
  if (!event.isPrimary || event.button !== 0 || cookieDrag) return;
  cookieDrag = { cookie, id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function moveCookieDrag(event) {
  if (!cookieDrag || cookieDrag.id !== event.pointerId) return;
  const dx = event.clientX - cookieDrag.x;
  const dy = event.clientY - cookieDrag.y;
  if (!cookieDrag.moved && Math.hypot(dx, dy) < 6) return;
  cookieDrag.moved = true;
  cookieDrag.cookie.button.classList.add("cookie-dragging");
  cookieDrag.cookie.button.style.transform = `translate(${dx}px, ${dy}px)`;
  for (const plate of cookiePlates) plate.classList.remove("cookie-drop-target");
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".cookie-plate")?.classList.add("cookie-drop-target");
}

function clearCookieDrag() {
  const previous = cookieDrag;
  cookieDrag = null;
  if (!previous) return;
  const button = previous.cookie.button;
  button.style.removeProperty("transform");
  button.classList.remove("cookie-dragging");
  if (button.hasPointerCapture(previous.id)) button.releasePointerCapture(previous.id);
  for (const plate of cookiePlates) plate.classList.remove("cookie-drop-target");
}

function endCookieDrag(event) {
  if (!cookieDrag || cookieDrag.id !== event.pointerId) return;
  const { moved, cookie } = cookieDrag;
  const plate = document.elementFromPoint(event.clientX, event.clientY)?.closest(".cookie-plate");
  clearCookieDrag();
  if (!moved) return;
  ignoreCookieClick = true;
  setTimeout(() => { ignoreCookieClick = false; }, 0);
  if (plate) moveSharingCookie(cookie, Number(plate.dataset.plate));
  else cookiesMessage.textContent = "Drop the cookie on a plate, or tap a cookie to move it.";
}

function cancelCookieDrag() {
  if (!cookieDrag) return;
  clearCookieDrag();
  cookiesMessage.textContent = "Drag cancelled. You can tap a cookie to move it instead.";
}

window.addEventListener("resize", cancelCookieDrag);
window.addEventListener("blur", cancelCookieDrag);

document.querySelector("#cookies-confirm").addEventListener("click", () => {
  if (sharingCookies.filter((cookie) => cookie.plate === 0).length !== sharingCookies.length / 2) {
    cookiesMessage.textContent = "Not quite fair yet! Give each reindeer the same number of cookies.";
    return;
  }
  cookiesScreen.hidden = true;
  document.querySelector("#benji-after-cookies-screen").hidden = false;
  document.title = "Benji: Puzzle 8 complete!";
  document.querySelector("#benji-after-cookies-heading").focus();
});

;
/* missing-pieces.js */
const missingScreen = document.querySelector("#missing-screen");
const missingPictures = document.querySelector("#missing-pictures");
const missingPieces = document.querySelector("#missing-pieces");
const missingMessage = document.querySelector("#missing-message");
const finishedPictures = new Set();
let selectedMissingPiece = null;
let missingDrag = null;
let ignoreMissingClick = false;

const missingScenes = [
  {
    name: "Snowman", piece: "Carrot", viewBox: "48 43 50 30",
    drawing: '<path d="M37 108L8 88 M83 108L112 88" stroke="#a97850" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="127" r="36" fill="#e4f0f3"/><circle cx="60" cy="91" r="27" fill="#fff9ec"/><circle cx="60" cy="52" r="24" fill="#fff9ec"/><path d="M35 32H85 M44 30V10H76V30" stroke="#243648" stroke-width="7" fill="#243648"/><g fill="#243648"><circle cx="52" cy="47" r="3"/><circle cx="68" cy="47" r="3"/><circle cx="60" cy="91" r="3"/><circle cx="60" cy="110" r="3"/><circle cx="60" cy="132" r="3"/></g><path d="M50 63Q60 72 70 63" fill="none" stroke="#243648" stroke-width="2"/><path d="M40 77H80" stroke="#d74549" stroke-width="9"/>',
    addition: '<path d="M59 52L89 57L59 61Z" fill="#ef8e2f" stroke="#a85519" stroke-width="1.5"/>',
  },
  {
    name: "Present", piece: "Bow", viewBox: "26 29 68 42",
    drawing: '<path d="M22 83H98V159H22Z" fill="#d74549"/><path d="M16 65H104V88H16Z" fill="#ee6868" stroke="#a9233c" stroke-width="2"/><path d="M53 65H67V159H53Z M22 113H98V127H22Z" fill="#ffda84"/>',
    addition: '<path d="M59 61C22 67 22 25 43 35Q55 40 60 59C65 40 77 25 87 36C102 56 77 65 61 61Z" fill="#ffda84" stroke="#bd8731" stroke-width="2"/><circle cx="60" cy="60" r="7" fill="#ffda84" stroke="#bd8731" stroke-width="2"/>',
  },
  {
    name: "Tree", piece: "Star", viewBox: "38 0 44 43",
    drawing: '<path d="M51 138H69V170H51Z" fill="#a97850"/><path d="M60 26L28 76H40L17 112H30L8 148H112L90 112H103L80 76H92Z" fill="#55b88a"/><path d="M34 76L82 103 M27 114L89 140" stroke="#ffda84" stroke-width="4"/><g fill="#ee6868"><circle cx="57" cy="61" r="5"/><circle cx="43" cy="99" r="5"/><circle cx="77" cy="120" r="5"/></g>',
    addition: '<path d="M60 3L65 16L79 17L68 26L72 40L60 32L48 40L52 26L41 17L55 16Z" fill="#ffda84" stroke="#bd8731" stroke-width="1.5"/>',
  },
];

document.querySelector("#benji-puzzle-nine-button").addEventListener("click", () => {
  document.querySelector("#benji-after-cookies-screen").hidden = true;
  missingScreen.hidden = false;
  document.title = "Benji: Puzzle 9 - What's missing?";
  if (!missingPictures.children.length) buildMissingPictures();
  document.querySelector("#missing-heading").focus();
});

function buildMissingPictures() {
  for (const scene of missingScenes) {
    const picture = document.createElement("button");
    picture.type = "button";
    picture.className = "missing-picture";
    picture.dataset.piece = scene.piece;
    picture.setAttribute("aria-label", scene.name);
    picture.innerHTML = `<svg viewBox="0 0 120 180" aria-hidden="true" focusable="false">${scene.drawing}<g class="missing-addition" display="none">${scene.addition}</g></svg>${scene.name}`;
    picture.addEventListener("click", () => {
      if (!ignoreMissingClick) finishMissingPicture(picture);
    });
    missingPictures.append(picture);
  }
  for (const index of [2, 0, 1]) {
    const scene = missingScenes[index];
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = "missing-piece";
    piece.dataset.piece = scene.piece;
    piece.setAttribute("aria-label", scene.piece);
    piece.setAttribute("aria-pressed", "false");
    piece.innerHTML = `<svg viewBox="${scene.viewBox}" aria-hidden="true" focusable="false">${scene.addition}</svg>${scene.piece}`;
    piece.addEventListener("click", () => {
      if (!ignoreMissingClick) selectMissingPiece(piece);
    });
    piece.addEventListener("pointerdown", startMissingDrag);
    piece.addEventListener("pointermove", moveMissingDrag);
    piece.addEventListener("pointerup", endMissingDrag);
    piece.addEventListener("pointercancel", cancelMissingDrag);
    piece.addEventListener("lostpointercapture", cancelMissingDrag);
    missingPieces.append(piece);
  }
}

function selectMissingPiece(piece) {
  selectedMissingPiece = piece;
  for (const button of missingPieces.children) button.setAttribute("aria-pressed", String(button === piece));
  missingMessage.textContent = `${piece.dataset.piece}. Choose its picture!`;
}

function finishMissingPicture(picture) {
  if (finishedPictures.has(picture.dataset.piece)) {
    missingMessage.textContent = "That picture is already finished! Try another.";
    return;
  }
  if (!selectedMissingPiece) {
    missingMessage.textContent = "Choose a missing piece first!";
    return;
  }
  if (selectedMissingPiece.dataset.piece !== picture.dataset.piece) {
    missingMessage.textContent = "Not that picture! Where does this piece belong?";
    return;
  }
  picture.querySelector(".missing-addition").removeAttribute("display");
  picture.classList.add("finished");
  picture.setAttribute("aria-label", `${picture.getAttribute("aria-label")}, finished`);
  finishedPictures.add(picture.dataset.piece);
  selectedMissingPiece.disabled = true;
  selectedMissingPiece.setAttribute("aria-pressed", "false");
  selectedMissingPiece = null;
  document.querySelector("#missing-progress").textContent = `${finishedPictures.size} of 3 pictures finished`;
  missingMessage.textContent = finishedPictures.size === 3 ? "All finished! Press Confirm." : "Perfect! What else is missing?";
  picture.focus({ preventScroll: true });
}

function startMissingDrag(event) {
  if (!event.isPrimary || event.button !== 0 || missingDrag) return;
  missingDrag = { button: event.currentTarget, id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function moveMissingDrag(event) {
  if (!missingDrag || missingDrag.id !== event.pointerId) return;
  const dx = event.clientX - missingDrag.x;
  const dy = event.clientY - missingDrag.y;
  if (!missingDrag.moved && Math.hypot(dx, dy) < 6) return;
  if (!missingDrag.moved) selectMissingPiece(missingDrag.button);
  missingDrag.moved = true;
  missingDrag.button.classList.add("missing-dragging");
  missingDrag.button.style.transform = `translate(${dx}px, ${dy}px)`;
  for (const picture of missingPictures.children) picture.classList.remove("missing-drop-target");
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".missing-picture")?.classList.add("missing-drop-target");
}

function clearMissingDrag() {
  const previous = missingDrag;
  missingDrag = null;
  if (!previous) return;
  previous.button.style.removeProperty("transform");
  previous.button.classList.remove("missing-dragging");
  if (previous.button.hasPointerCapture(previous.id)) previous.button.releasePointerCapture(previous.id);
  for (const picture of missingPictures.children) picture.classList.remove("missing-drop-target");
}

function endMissingDrag(event) {
  if (!missingDrag || missingDrag.id !== event.pointerId) return;
  const moved = missingDrag.moved;
  const picture = document.elementFromPoint(event.clientX, event.clientY)?.closest(".missing-picture");
  clearMissingDrag();
  if (!moved) return;
  ignoreMissingClick = true;
  setTimeout(() => { ignoreMissingClick = false; }, 0);
  if (picture) finishMissingPicture(picture);
  else missingMessage.textContent = "Drop the piece on a picture, or tap its picture instead.";
}

function cancelMissingDrag() {
  if (!missingDrag) return;
  clearMissingDrag();
  missingMessage.textContent = "Drag cancelled. Tap a picture to place your piece.";
}

window.addEventListener("resize", cancelMissingDrag);
window.addEventListener("blur", cancelMissingDrag);

document.querySelector("#missing-confirm").addEventListener("click", () => {
  if (finishedPictures.size !== missingScenes.length) {
    missingMessage.textContent = "Finish all three pictures first!";
    return;
  }
  missingScreen.hidden = true;
  document.querySelector("#benji-after-missing-screen").hidden = false;
  document.title = "Benji: Puzzle 9 complete!";
  document.querySelector("#benji-after-missing-heading").focus();
});

;
/* password-entry.js */
const passwordEntryScreen = document.querySelector("#password-entry-screen");
const passwordEntryForm = document.querySelector("#password-entry-form");
const passwordPartInput = document.querySelector("#password-part-input");
const passwordEntryMessage = document.querySelector("#password-entry-message");
const passwordOwnerButtons = document.querySelectorAll("[data-password-owner]");
const acceptedPasswordParts = new Set();
let passwordPartOwner = null;

document.querySelector("#enter-password-button").addEventListener("click", () => {
  document.querySelector("#entry-screen").hidden = true;
  passwordEntryScreen.hidden = false;
  document.title = "Enter the password";
  document.querySelector("#password-entry-heading").focus();
});

document.querySelector("#password-entry-home").addEventListener("click", () => {
  passwordEntryScreen.hidden = true;
  document.querySelector("#entry-screen").hidden = false;
  document.title = "Unlock your presents";
  document.querySelector("#enter-password-button").focus();
});

for (const button of passwordOwnerButtons) {
  button.addEventListener("click", () => {
    passwordPartOwner = button.dataset.passwordOwner;
    for (const other of passwordOwnerButtons) other.setAttribute("aria-pressed", String(other === button));
    document.querySelector("#password-part-label").textContent = `${passwordPartOwner}'s password part`;
    passwordEntryForm.hidden = false;
    passwordPartInput.value = "";
    passwordPartInput.removeAttribute("aria-invalid");
    passwordEntryMessage.textContent = "";
    passwordPartInput.focus();
  });
}

passwordPartInput.addEventListener("input", () => {
  passwordPartInput.removeAttribute("aria-invalid");
  passwordEntryMessage.textContent = "";
});

passwordEntryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordPartOwner === null) {
    passwordEntryMessage.textContent = "Choose James or Benji first!";
    return;
  }
  const expectedPart = passwordPartOwner === "James" ? "EASE" : "PL";
  const answer = passwordPartInput.value.replace(/\s+/g, "").toUpperCase();
  if (answer !== expectedPart) {
    passwordPartInput.setAttribute("aria-invalid", "true");
    passwordEntryMessage.textContent = `That isn't ${passwordPartOwner}'s part. Check your letters and try again!`;
    passwordPartInput.focus();
    return;
  }
  acceptedPasswordParts.add(passwordPartOwner);
  passwordPartInput.value = "";
  passwordPartInput.removeAttribute("aria-invalid");
  if (acceptedPasswordParts.size === 2) {
    passwordEntryScreen.hidden = true;
    document.querySelector("#password-unlocked-screen").hidden = false;
    document.title = "You found the password!";
    document.querySelector("#password-unlocked-heading").focus();
    return;
  }
  const nextOwner = passwordPartOwner === "James" ? "Benji" : "James";
  document.querySelector("#password-parts-progress").textContent = passwordPartOwner === "James"
    ? "_ _ E A S E"
    : "P L _ _ _ _";
  passwordEntryMessage.textContent = `${passwordPartOwner}'s part is saved! Now enter ${nextOwner}'s part.`;
  passwordEntryForm.hidden = true;
  passwordPartOwner = null;
  for (const button of passwordOwnerButtons) {
    button.setAttribute("aria-pressed", "false");
    if (button.dataset.passwordOwner === nextOwner) button.focus();
  }
});
