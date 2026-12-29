// squad.js - player cards and the position filter (Squad page)

// Every player is one small array: [shirt number, name, position, age]
// (the first item of an array is at index 0, so the name is players[i][1])
// TODO: add more players. Aim for 16-20, with at least 2 in every position.
var players = [
  [1, "Liam Hartley", "GK", 27],
  [4, "Declan Moore", "DF", 24],
  [8, "Mateo Silva", "MF", 22],
  [9, "Jonas Berg", "FW", 26]
];

// Builds the cards for the players that match the chosen position
function filterSquad() {
  var chosen = document.getElementById("positionFilter").value;   // "all", "GK", "DF", "MF" or "FW"
  var html = "";
  var shown = 0;

  for (var i = 0; i < players.length; i++) {
    var position = players[i][2];

    if (chosen === "all" || chosen === position) {
      html += '<div class="col">';
      html += '  <div class="card h-100 text-center">';
      html += '    <div class="card-body">';
      html += '      <p class="shirt-number">' + players[i][0] + '</p>';
      html += '      <h2 class="h5 card-title">' + players[i][1] + '</h2>';
      html += '      <p class="card-text">' + position + ' | Age ' + players[i][3] + '</p>';
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
      shown = shown + 1;
    }
  }

  document.getElementById("squadList").innerHTML = html;
  document.getElementById("squadCount").innerHTML = "Showing " + shown + " of " + players.length + " players";

  if (shown === 0) {
    document.getElementById("noResults").style.display = "block";
  } else {
    document.getElementById("noResults").style.display = "none";
  }
}

// Show all the players when the page opens
filterSquad();
