['skillsedit'].forEach(id => {
  fetch(`../../pages/skills/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
