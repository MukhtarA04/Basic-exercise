function showExercises(id) {
  const boxes = document.querySelectorAll('.exercise-box');
  boxes.forEach(box => {
    box.style.display = (box.id === id) ? 'block' : 'none';
  });
}
