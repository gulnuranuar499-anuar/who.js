<!DOCTYPE html>
<html lang="kk">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Super Simple Secret Santa 🎁</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
    <h1>Secret Santa 🎄</h1>
    <p>Enter the list of names, separated by commas:</p>
    <input type="text" id="namesInput" placeholder="Rudolph, Dasher, Comet">
    <br>
    <button onclick="createAssignments()">Create Assignments</button>

    <h2>Participant Links:</h2>
    <ul id="linksList"></ul>
</div>

<script src="who.js"></script>
<script>
function createAssignments() {
    const input = document.getElementById('namesInput').value;
    if(!input) { alert("Please enter some names!"); return; }

    let names = input.split(',').map(n => n.trim()).filter(n => n!=="");
    if(names.length < 2) { alert("At least 2 participants required!"); return; }

    let givers = [...names];
    let receivers = [...names];
    let assignments = [];

    givers.forEach(giver => {
        let possible = receivers.filter(r => r !== giver);
        let receiver = possible[Math.floor(Math.random() * possible.length)];
        assignments.push({giver, receiver});
        receivers.splice(receivers.indexOf(receiver), 1);
    });

    const ul = document.getElementById('linksList');
    ul.innerHTML = '';
    assignments.forEach(pair => {
        const li = document.createElement('li');
        const encoded = btoa(`${pair.giver},${pair.receiver}`);
        li.innerHTML = `${pair.giver}: <a href="w.html#${encoded}" target="_blank">Link</a>`;
        ul.appendChild(li);
    });
}
</script>
</body>
</html>
