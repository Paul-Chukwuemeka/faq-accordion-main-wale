const faq = [
  {
    question: "What is Frontend Mentor, and how will it help me?",
    answer:
      "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
  },
  {
    question: "Is Frontend Mentor free?",
    answer:
      "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
  },
  {
    question: "Can I use Frontend Mentor projects in my portfolio?",
    answer:
      "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
  },
  {
    question: "How can I get help if I'm stuck on a Frontend Mentor challenge?",
    answer:
      "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
  },
];

// ============================================================
// STEP 1: SELECT THE FAQ CONTAINER
// ============================================================
// We use querySelector() to find the element with the class "faqs" in our HTML.
// This is the parent container where all our FAQ items will live.
// Think of it as the "box" we will be filling with questions and answers.
const faqContainer = document.querySelector(".faqs");


// ============================================================
// STEP 2: LOOP THROUGH THE FAQ DATA AND BUILD THE HTML
// ============================================================
// forEach() goes through every object in our faq array one by one.
// For each object, we receive:
//   - `item` : the current FAQ object, e.g. { question: "...", answer: "..." }
//   - `idx`  : the position of that item in the array (0, 1, 2, 3...)
//              We use idx later to know WHICH question was clicked.
faq.forEach((item, idx) => {

  // --- Create the outer wrapper for one FAQ entry ---
  // Every question+answer pair is wrapped in a <div class="item">.
  // This makes it easy to style and select each FAQ block independently.
  const newItem = document.createElement("div");
  newItem.classList.add("item");
  faqContainer.append(newItem); // Place the wrapper inside the faqContainer in the page


  // --- Create the clickable top row ---
  // The "top" div holds the question text and the toggle button side by side.
  // When the user clicks anywhere on this row, the answer will show or hide.
  const top = document.createElement("div");
  top.classList.add("top");

  // Attach a click event listener to the top row.
  // Every time it is clicked, we call handleClick() and pass the current `idx`.
  // This tells handleClick() exactly which FAQ item was clicked.
  // We use an arrow function `() =>` so that `idx` keeps its correct value per item.
  top.addEventListener("click", () => handleClick(idx));


  // --- Create the question heading ---
  // We use an <h2> tag to display the question text.
  // .textContent safely inserts the text without risking HTML injection.
  const question = document.createElement("h2");
  question.textContent = item.question;


  // --- Create the toggle button with an icon ---
  // The button holds an <img> that shows a "+" icon by default (collapsed state).
  // When the item is opened, we will swap this image to a "−" icon in handleClick().
  const btn = document.createElement("button");
  const btnImage = document.createElement("img");
  btnImage.src = "./assets/images/icon-plus.svg"; // Plus icon = item is currently closed
  btn.append(btnImage); // Put the image inside the button


  // --- Assemble the top row ---
  // Place the question heading and the button inside the top row div.
  // Then place the entire top row inside the item wrapper.
  top.append(question, btn);


  // --- Create the answer paragraph ---
  // The answer starts hidden. The CSS class "hidden" should have `display: none`
  // so the answer is invisible until the user clicks to expand it.
  const answer = document.createElement("p");
  answer.classList.add("hidden");
  answer.textContent = item.answer; // Fill in the answer text from our data


  // --- Add everything into the item wrapper ---
  // Our final structure for each FAQ looks like this:
  //
  //  <div class="item">
  //    <div class="top">          ← clickable row
  //      <h2>Question text</h2>
  //      <button><img /></button>
  //    </div>
  //    <p class="hidden">Answer text</p>
  //  </div>
  newItem.append(top, answer);


  // --- Add a divider line between items ---
  // We skip the first item (idx === 0) because there's nothing above it to separate.
  // For all other items, a subtle top border acts as a visual divider.
  if (idx > 0) {
    newItem.style.borderTop = "solid 1px rgba(0,0,0,0.08)";
  }
});


// ============================================================
// STEP 3: HANDLE CLICKING A QUESTION (ACCORDION BEHAVIOR)
// ============================================================
// This function is called every time a user clicks a question row.
// It receives `idx` — the index of the question that was clicked.
//
// The accordion rule: only ONE answer is open at a time.
// So when we open one item, we must close all the others.
function handleClick(idx) {

  // Get a fresh list of all ".item" elements and convert it to a real array.
  // We use Array.from() because querySelectorAll() returns a NodeList,
  // which looks like an array but doesn't have all array methods available.
  const items = Array.from(faqContainer.querySelectorAll(".item"));

  // Loop through every FAQ item on the page
  items.forEach((item, i) => {

    // Find the answer <p> and the icon <img> inside this particular item
    const answer = item.querySelector("p");
    const img = item.querySelector(".top img");

    if (i === idx) {
      // ✅ This is the item the user just clicked — OPEN IT
      // Remove the "hidden" class so the answer becomes visible
      answer.classList.remove("hidden");
      // Swap the icon from "+" to "−" to show the item is now expanded
      img.src = "./assets/images/icon-minus.svg";

    } else {
      // ❌ This is NOT the clicked item — CLOSE IT
      // Reset the className to just "hidden", closing the answer
      // (using className = "hidden" replaces ALL classes, not just toggles one)
      answer.className = "hidden";
      // Swap the icon back to "+" to show the item is collapsed
      img.src = "./assets/images/icon-plus.svg";
    }
  });
}