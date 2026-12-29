// fixtures.js - fixtures and results table with two filters (Fixtures page)

// Every match is one small array: [date, opponent, venue, status, score]
// status is "upcoming" or "played". The score of an upcoming match is "-".
// TODO: change the opponents and dates to your own fictional clubs.
// Aim for 10-12 matches: about half played, half upcoming, mixed Home and Away.
var matches = [
  ["06 Sep 2026", "South Forest", "Home", "played", "2 - 1"],
  ["20 Sep 2026", "Liverfield FC", "Away", "played", "0 - 0"],
  ["11 Oct 2026", "Totnes Hotspur", "Home", "played", "4 - 1"],
  ["25 Oct 2026", "Oldcastle United", "Away", "played", "2 - 3"],
  ["08 Nov 2026", "Emerald Palace", "Home", "played", "1 - 0"],

  ["10 Jan 2027", "Totnes Hotspur", "Away", "upcoming", "-"],
  ["24 Jan 2027", "Oldcastle United", "Home", "upcoming", "-"],
  ["07 Feb 2027", "South Forest", "Away", "upcoming", "-"],
  ["21 Feb 2027", "Emerald Palace", "Away", "upcoming", "-"],
  ["07 Mar 2027", "Liverfield FC", "Home", "upcoming", "-"]
];

// Builds the table rows for the matches that match both filters
function filterMatches() {
  var statusChoice = document.getElementById("statusFilter").value;   // "all", "upcoming" or "played"
  var venueChoice = document.getElementById("venueFilter").value;     // "all", "Home" or "Away"
  var html = "";
  var shown = 0;

  for (var i = 0; i < matches.length; i++) {
    var okStatus = (statusChoice === "all" || statusChoice === matches[i][3]);
    var okVenue = (venueChoice === "all" || venueChoice === matches[i][2]);

    if (okStatus && okVenue) {
      html += "<tr>";
      html += "<td>" + matches[i][0] + "</td>";
      html += "<td>" + matches[i][1] + "</td>";
      html += "<td>" + matches[i][2] + "</td>";
      html += '<td class="match-score">' + matches[i][4] + "</td>";
      html += "</tr>";
      shown = shown + 1;
    }
  }

  document.getElementById("matchList").innerHTML = html;
  document.getElementById("matchCount").innerHTML = "Showing " + shown + " of " + matches.length + " matches";

  if (shown === 0) {
    document.getElementById("noMatches").style.display = "block";
  } else {
    document.getElementById("noMatches").style.display = "none";
  }
}

// Show all the matches when the page opens
filterMatches();
