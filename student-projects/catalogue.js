// Adapted from the DIKU IMAGE student-project board's multi-topic filter.
const cards = Array.from(document.querySelectorAll(".project-card"));
const topicsByCard = new Map(cards.map(card => [card, JSON.parse(card.dataset.topics) || []]));
const topicNames = [...new Set([...topicsByCard.values()].flat())].sort((a, b) => a.localeCompare(b));
const choices = document.getElementById("topic-choices");
const count = document.getElementById("project-count");

function applyFilters() {
  const selected = Array.from(choices.querySelectorAll(":checked"), input => input.value);
  let visible = 0;
  for (const [card, topics] of topicsByCard) {
    card.hidden = selected.length > 0 && !topics.some(topic => selected.includes(topic));
    if (!card.hidden) visible++;
  }
  count.textContent = `Showing ${visible} of ${cards.length} project ideas`;
}

if (topicNames.length > 1) {
  for (const topic of topicNames) {
    const label = document.createElement("label");
    label.className = "topic-choice";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = topic;
    label.append(checkbox, document.createTextNode(topic));
    choices.append(label);
  }
  choices.addEventListener("change", applyFilters);
  document.getElementById("project-filters").hidden = false;
  applyFilters();
}

function revealTarget() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  if (target.classList.contains("project-card")) {
    if (target.hidden) {
      for (const input of choices.querySelectorAll(":checked")) input.checked = false;
      applyFilters();
    }
    target.querySelector("details").open = true;
  } else if (target.classList.contains("faq-item")) {
    target.open = true;
  } else {
    return;
  }
  target.scrollIntoView();
}

window.addEventListener("hashchange", revealTarget);
document.querySelector(".project-board").addEventListener("click", event => {
  const link = event.target.closest(".project-link");
  if (link && link.hash === window.location.hash) revealTarget();
});
revealTarget();
