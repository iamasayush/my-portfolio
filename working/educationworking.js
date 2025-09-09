['educationedit'].forEach(id => {
  fetch(`../../pages/education/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
