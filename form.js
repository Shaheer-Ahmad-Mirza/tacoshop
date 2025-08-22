document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault(); // prevent default form action

    const form = e.target;
    const data = new FormData(form);

    fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(data)
    })
    .then(response => response.text())
    .then(text => {
        document.getElementById('status').innerText = text;
        form.reset();
    })
    .catch(err => {
        document.getElementById('status').innerText = 'Error saving data!';
        console.error(err);
    });
});
