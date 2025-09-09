['messageedit'].forEach(id => {
  fetch(`../../pages/message/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
