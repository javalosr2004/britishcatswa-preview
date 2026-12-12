// "Ask about <kitten>" jumps to the form with that kitten already chosen.
const select = document.getElementById('kitten-select');
document.querySelectorAll('[data-kitten]').forEach(link => {
  link.addEventListener('click', () => { select.value = link.dataset.kitten; });
});

// Concept preview: the form never sends anywhere. The button only explains that.
const status = document.getElementById('form-status');
document.getElementById('send').addEventListener('click', () => { status.hidden = false; });
