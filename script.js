// ==========================================================
// WELCOME TOUR
// ==========================================================

// 1. The order of the steps and the visitor's answers
const steps = ["welcome", "department", "category", "budget", "stores", "priority",
               "results", "premium", "paywall", "confirmation"];
let currentStep = "welcome";
let answers = {};

// 2. Fictional offers: [store, name, price, old price]
// Women's clothing
const offers = {
  tops: [
    ["Zara", "Ribbed tank top", 14.99, 22.99], ["Zara", "Satin top", 32, 49],
    ["H&M", "Cotton top", 9.99, 14.99], ["H&M", "Wrap top", 24.99, 39.99],
    ["Mango", "Linen top", 22.99, 35.99], ["Mango", "Draped top", 39, 55],
    ["ONLY", "Striped top", 12.99, 19.99], ["ONLY", "Knit top", 29, 39]
  ],
  jeans: [
    ["Zara", "Slim-fit jeans", 25.99, 39.99], ["Zara", "Straight-leg jeans", 39, 65],
    ["Zara", "Relaxed-fit jeans", 55, 79.99], ["Zara", "Selvedge jeans", 89, 119],
    ["H&M", "Skinny jeans", 19.99, 29.99], ["H&M", "Bootcut jeans", 34.99, 44.99],
    ["H&M", "Loose jeans", 49.99, 59.99], ["H&M", "Premium denim jeans", 79.99, 99.99],
    ["Mango", "Cropped jeans", 27.99, 45.99], ["Mango", "Wide-leg jeans", 49, 69.99],
    ["Mango", "High-waist jeans", 59.99, 79.99], ["Mango", "Embroidered jeans", 95, 129.99],
    ["ONLY", "Push-up jeans", 22.99, 34.99], ["ONLY", "Mom jeans", 36.99, 49.99],
    ["ONLY", "Flared jeans", 46.99, 64.99], ["ONLY", "Coated jeans", 64.99, 84.99]
  ],
  sneakers: [
    ["Zara", "Canvas sneakers", 27.99, 39.99], ["Zara", "Retro sneakers", 45, 65],
    ["Zara", "Chunky sneakers", 59, 89.99], ["Zara", "Leather sneakers", 85, 119],
    ["H&M", "Slip-on sneakers", 17.99, 24.99], ["H&M", "Court sneakers", 32.99, 44.99],
    ["H&M", "High-top sneakers", 44.99, 59.99], ["H&M", "Suede sneakers", 74.99, 89.99],
    ["Mango", "Cotton sneakers", 29.99, 49.99], ["Mango", "Contrast sneakers", 42, 59.99],
    ["Mango", "Platform sneakers", 57.99, 75.99], ["Mango", "Leather runners", 99, 139.99],
    ["ONLY", "Low-top sneakers", 24.99, 34.99], ["ONLY", "Striped sneakers", 37.99, 49.99],
    ["ONLY", "Sporty sneakers", 47.99, 69.99], ["ONLY", "Metallic sneakers", 69.99, 94.99]
  ],
  jackets: [
    ["Zara", "Light overshirt", 29.99, 49.99], ["Zara", "Denim jacket", 49, 69.99],
    ["Zara", "Bomber jacket", 59.99, 99.99], ["Zara", "Wool-blend jacket", 95, 149],
    ["H&M", "Fleece jacket", 24.99, 34.99], ["H&M", "Utility jacket", 44.99, 59.99],
    ["H&M", "Padded jacket", 54.99, 79.99], ["H&M", "Faux-leather jacket", 69.99, 89.99],
    ["Mango", "Knit jacket", 28.99, 55.99], ["Mango", "Quilted jacket", 52, 79.99],
    ["Mango", "Cropped jacket", 58, 85.99], ["Mango", "Trench jacket", 98, 159.99],
    ["ONLY", "Sweat jacket", 26.99, 39.99], ["ONLY", "Corduroy jacket", 46.99, 64.99],
    ["ONLY", "Biker jacket", 56.99, 79.99], ["ONLY", "Winter jacket", 84.99, 119.99]
  ],
  dresses: [
    ["Zara", "Mini dress", 24.99, 35.99], ["Zara", "Shirt dress", 42, 59.99],
    ["Zara", "Satin dress", 55, 85], ["Zara", "Linen maxi dress", 79, 109],
    ["H&M", "Jersey dress", 14.99, 24.99], ["H&M", "Wrap dress", 34.99, 49.99],
    ["H&M", "Pleated dress", 49.99, 69.99], ["H&M", "Evening dress", 89.99, 119.99],
    ["Mango", "Printed dress", 29.99, 45.99], ["Mango", "Midi dress", 47, 69.99],
    ["Mango", "Knit dress", 59.99, 89.99], ["Mango", "Silk-blend dress", 99, 149.99],
    ["ONLY", "T-shirt dress", 19.99, 29.99], ["ONLY", "Floral dress", 36.99, 49.99],
    ["ONLY", "Lace dress", 51.99, 74.99], ["ONLY", "Party dress", 74.99, 99.99]
  ]
};

// Men's clothing
const mensOffers = {
  tshirts: [
    ["Zara", "Heavyweight T-shirt", 17.99, 25.99], ["Zara", "Boxy T-shirt", 24, 35],
    ["H&M", "Cotton T-shirt", 9.99, 14.99], ["H&M", "Graphic T-shirt", 18, 29],
    ["Mango", "Striped T-shirt", 19.99, 29.99], ["Mango", "Linen T-shirt", 35, 49],
    ["ONLY", "Pocket T-shirt", 15.99, 24.99], ["ONLY", "Oversized T-shirt", 22, 32]
  ],
  hoodies: [
    ["Zara", "Relaxed hoodie", 29.99, 45], ["Zara", "Zip-up hoodie", 49, 69],
    ["H&M", "Cotton hoodie", 19.99, 29.99], ["H&M", "Printed hoodie", 39.99, 49.99],
    ["Mango", "Fleece hoodie", 27.99, 39.99], ["Mango", "Knit hoodie", 59, 79],
    ["ONLY", "Classic hoodie", 24.99, 34.99], ["ONLY", "Oversized hoodie", 42, 59]
  ],
  jeans: [
    ["Zara", "Slim-fit jeans", 25.99, 39.99], ["Zara", "Straight-leg jeans", 39, 65],
    ["Zara", "Relaxed-fit jeans", 55, 79.99], ["Zara", "Selvedge jeans", 89, 119],
    ["H&M", "Regular jeans", 19.99, 29.99], ["H&M", "Tapered jeans", 34.99, 44.99],
    ["H&M", "Loose jeans", 49.99, 59.99], ["H&M", "Premium denim jeans", 79.99, 99.99],
    ["Mango", "Basic jeans", 27.99, 45.99], ["Mango", "Dark-wash jeans", 49, 69.99],
    ["Mango", "Vintage-wash jeans", 59.99, 79.99], ["Mango", "Raw denim jeans", 95, 129.99],
    ["ONLY", "Skinny jeans", 22.99, 34.99], ["ONLY", "Carpenter jeans", 36.99, 49.99],
    ["ONLY", "Baggy jeans", 46.99, 64.99], ["ONLY", "Cargo jeans", 64.99, 84.99]
  ],
  sneakers: [
    ["Zara", "Canvas sneakers", 27.99, 39.99], ["Zara", "Retro sneakers", 45, 65],
    ["Zara", "Chunky sneakers", 59, 89.99], ["Zara", "Leather sneakers", 85, 119],
    ["H&M", "Slip-on sneakers", 17.99, 24.99], ["H&M", "Court sneakers", 32.99, 44.99],
    ["H&M", "High-top sneakers", 44.99, 59.99], ["H&M", "Suede sneakers", 74.99, 89.99],
    ["Mango", "Cotton sneakers", 29.99, 49.99], ["Mango", "Contrast sneakers", 42, 59.99],
    ["Mango", "Running sneakers", 57.99, 75.99], ["Mango", "Leather runners", 99, 139.99],
    ["ONLY", "Low-top sneakers", 24.99, 34.99], ["ONLY", "Striped sneakers", 37.99, 49.99],
    ["ONLY", "Sporty sneakers", 47.99, 69.99], ["ONLY", "Trail sneakers", 69.99, 94.99]
  ],
  jackets: [
    ["Zara", "Light overshirt", 29.99, 49.99], ["Zara", "Denim jacket", 49, 69.99],
    ["Zara", "Bomber jacket", 59.99, 99.99], ["Zara", "Wool-blend jacket", 95, 149],
    ["H&M", "Fleece jacket", 24.99, 34.99], ["H&M", "Utility jacket", 44.99, 59.99],
    ["H&M", "Padded jacket", 54.99, 79.99], ["H&M", "Faux-leather jacket", 69.99, 89.99],
    ["Mango", "Zip jacket", 28.99, 55.99], ["Mango", "Quilted jacket", 52, 79.99],
    ["Mango", "Field jacket", 58, 85.99], ["Mango", "Tailored blazer", 98, 159.99],
    ["ONLY", "Sweat jacket", 26.99, 39.99], ["ONLY", "Corduroy jacket", 46.99, 64.99],
    ["ONLY", "Biker jacket", 56.99, 79.99], ["ONLY", "Winter jacket", 84.99, 119.99]
  ]
};

// 3. Small helpers
function getStep(name) {
  return document.querySelector('[data-step="' + name + '"]');
}
function euro(amount) {
  return "€" + amount.toFixed(2);
}

// 4. Show one step and hide all the others
function showStep(name) {
  currentStep = name;
  for (const step of steps) {
    getStep(step).hidden = step !== name;
  }
  window.scrollTo(0, 0);
  getStep(name).querySelector("h1").focus({ preventScroll: true }); // for screen readers

  if (name === "results") {
    showOffers();
    trackEvent("results_view", { category: answers.category });
  }
  if (name === "premium") trackEvent("premium_intro_view");
  if (name === "paywall") trackEvent("paywall_view");
}

// 5. Go to a step and remember it, so the browser's back button works too
function goTo(name) {
  history.pushState({ step: name }, "");
  showStep(name);
}
history.replaceState({ step: "welcome" }, "");
window.addEventListener("popstate", (event) => {
  if (event.state) showStep(event.state.step);
});

// 6. Start, Back and simple "next" buttons
document.getElementById("start-button").addEventListener("click", () => {
  trackEvent("tour_start");
  goTo("department");
});
for (const button of document.querySelectorAll(".back-button")) {
  button.addEventListener("click", () => history.back());
}
for (const button of document.querySelectorAll("[data-next]")) {
  button.addEventListener("click", () => goTo(button.dataset.next));
}

// 7. The five questions: check the answer, save it, track it, go on
for (const form of document.querySelectorAll("[data-question]")) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // do not reload the page
    const question = form.dataset.question;
    const selected = new FormData(form).getAll(question);
    const error = form.querySelector(".error");
    const details = { step_id: question };

    if (selected.length === 0) {
      error.textContent = "Please choose an answer to continue.";
      return;
    }

    if (question === "budget") {
      const amount = Number(document.getElementById("custom-budget").value);
      if (selected[0] === "custom") {
        if (!Number.isInteger(amount) || amount < 1 || amount > 9999) {
          error.textContent = "Please enter a whole number from 1 to 9999.";
          return;
        }
        answers.budget = amount;
        details.budget_amount = amount;
      } else if (selected[0] === "no_limit") {
        answers.budget = Infinity;
      } else {
        answers.budget = Number(selected[0]);
      }
      details.budget_band = selected[0];
    } else if (question === "stores") {
      answers.stores = selected[0] === "all" ? ["Zara", "H&M", "Mango", "ONLY"] : selected;
      details.preferred_stores = selected.join(", ");
    } else if (question === "priority") {
      answers.priority = selected[0];
      details.shopping_priority = selected[0];
    } else {
      answers[question] = selected[0];
      details[question] = selected[0];
    }

    error.textContent = "";
    trackEvent("onboarding_step_complete", details);
    goTo(steps[steps.indexOf(currentStep) + 1]);
  });

  // Remove the error message as soon as the visitor changes something
  form.addEventListener("input", () => {
    form.querySelector(".error").textContent = "";
  });
}

// 8. Budget: show the amount field only for "My own amount"
for (const input of document.querySelectorAll('[name="budget"]')) {
  input.addEventListener("change", () => {
    document.getElementById("custom-amount").hidden = input.value !== "custom";
  });
}

// 9. Stores: "All stores" cannot be combined with single stores
const storeInputs = document.querySelectorAll('[name="stores"]');
for (const input of storeInputs) {
  input.addEventListener("change", () => {
    if (!input.checked) return;
    for (const other of storeInputs) {
      if (input.value === "all" ? other !== input : other.value === "all") {
        other.checked = false;
      }
    }
  });
}

// 10. Find the offers that match the answers (at most three)
function findOffers() {
  const list = answers.department === "men" ? mensOffers : offers;
  const mixed = answers.category === "other";
  const candidates = mixed ? Object.values(list).flat() : list[answers.category];
  const matches = candidates.filter(([store, name, price]) =>
    answers.stores.includes(store) && price <= answers.budget);

  matches.sort((a, b) => a[2] - b[2]); // lowest price first

  if (answers.priority === "biggest_discount") {
    matches.sort((a, b) => (1 - b[2] / b[3]) - (1 - a[2] / a[3]));
  }
  if (mixed) {
    // Take the best match per category, favouring different stores when requested.
    let remaining = matches;
    const picks = [];
    while (remaining.length && picks.length < 3) {
      let next = remaining[0];
      if (answers.priority === "favourite_brands") {
        next = remaining.find(item => !picks.some(pick => pick[0] === item[0])) || next;
      }
      picks.push(next);
      const group = Object.values(list).find(items => items.includes(next));
      remaining = remaining.filter(item => !group.includes(item));
    }
    return picks;
  }
  if (answers.priority === "favourite_brands") {
    // First the best offer of each chosen store, then the rest
    const best = answers.stores.map((store) => matches.find((offer) => offer[0] === store)).filter(Boolean);
    const rest = matches.filter((offer) => !best.includes(offer));
    return best.concat(rest).slice(0, 3);
  }
  return matches.slice(0, 3);
}

// 11. Show the offers as clickable cards
function showOffers() {
  const label = answers.category === "tshirts" ? "T-shirts" : answers.category;
  const category = answers.category === "other" ? "A little of everything" :
    (answers.department === "women" ? "Women’s " : "Men’s ") + label;
  document.getElementById("results-title").textContent =
    category + (answers.budget === Infinity ? ". Any price." : ". Up\u00a0to\u00a0€" + answers.budget + ".");

  const list = document.getElementById("offers");
  list.replaceChildren();
  const matches = findOffers();

  if (matches.length === 0) {
    const message = document.createElement("p");
    message.className = "text";
    message.textContent = "No offers match this budget yet. Go back and try a higher amount or more stores.";
    list.append(message);
  }

  for (const [store, name, price, oldPrice] of matches) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "offer";
    card.setAttribute("aria-pressed", "false");

    const discount = Math.round((1 - price / oldPrice) * 100);
    const parts = [
      ["offer-name", name], ["offer-name", euro(price)],
      ["offer-small", store], ["offer-small", "Was " + euro(oldPrice) + " (−" + discount + "%)"]
    ];
    for (const [className, text] of parts) {
      const part = document.createElement("span");
      part.className = className;
      part.textContent = text;
      card.append(part);
    }

    card.addEventListener("click", () => {
      const saved = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", saved);
      card.children[2].textContent = saved ? store + ", saved" : store;
      if (saved) {
        const offerId = (store + "_" + name).toLowerCase().replace(/[^a-z]+/g, "_");
        trackEvent("offer_click", { offer_id: offerId });
      }
    });
    list.append(card);
  }
}

// 12. Paywall and simulated checkout
const paywall = document.getElementById("paywall-form");
const checkout = document.getElementById("checkout");
const planTexts = { monthly: "monthly, €3.99 / month", yearly: "yearly, €29.99 / year" };

for (const input of paywall.querySelectorAll('[name="plan"]')) {
  input.addEventListener("change", () => {
    paywall.querySelector(".error").textContent = "";
    trackEvent("plan_select", { plan: input.value });
  });
}

paywall.addEventListener("submit", (event) => {
  event.preventDefault();
  const plan = paywall.elements.plan.value;
  if (plan === "") {
    paywall.querySelector(".error").textContent = "Please choose a plan, or continue for free.";
    return;
  }
  document.getElementById("checkout-plan").textContent = planTexts[plan];
  checkout.showModal();
});

document.getElementById("cancel-button").addEventListener("click", () => checkout.close());

// This is our conversion
document.getElementById("confirm-button").addEventListener("click", () => {
  const plan = paywall.elements.plan.value;
  checkout.close();
  trackEvent("mock_subscription_complete", { plan: plan });
  document.getElementById("chosen-plan").textContent = "FirstOne Plus, " + planTexts[plan] + " (demo)";
  goTo("confirmation");
});

document.getElementById("free-button").addEventListener("click", () => {
  trackEvent("continue_free");
  document.getElementById("chosen-plan").textContent = "FirstOne Free";
  goTo("confirmation");
});

// 13. Start again with empty answers
document.getElementById("restart-button").addEventListener("click", () => {
  answers = {};
  for (const form of document.querySelectorAll("form")) form.reset();
  document.getElementById("custom-amount").hidden = true;
  goTo("welcome");
});

// 14. Match the available categories and photo to the selected department.
for (const input of document.querySelectorAll('[name="department"]')) {
  input.addEventListener("change", () => {
    for (const card of document.querySelectorAll(".categories [data-for]")) {
      card.hidden = card.dataset.for !== input.value;
      const radio = card.querySelector("input");
      radio.disabled = card.hidden;
      if (card.hidden) radio.checked = false;
    }

    for (const photo of document.querySelectorAll(".department-photo")) {
      photo.src = "images/" + input.value + ".jpg"; // women.jpg or men.jpg
      photo.hidden = false;
    }
  });
}

// 15. Number the questions automatically (1 of 5, 2 of 5, ...)
const questions = document.querySelectorAll("[data-question]");
questions.forEach((form, index) => {
  const number = index + 1;
  const bar = form.querySelector("progress");
  bar.max = questions.length;
  bar.value = number;
  bar.setAttribute("aria-label", "Question " + number + " of " + questions.length);
  form.querySelector(".progress span:nth-child(2)").textContent = number + " of " + questions.length;

  const label = form.closest("section").querySelector(".label");
  label.textContent = "0" + number + " / " + label.textContent.split(" / ")[1];
});
