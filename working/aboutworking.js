['aboutmeedit'].forEach(id => {
  fetch(`../../pages/aboutme/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
