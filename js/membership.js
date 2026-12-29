// membership.js - price calculator and join form validation (Membership page)

// ---------- Feature 1: price calculator ----------
var PROGRAMME_PRICE = 25;   // euro per member

function calculatePrice() {
  var price = parseFloat(document.getElementById("calcType").value);   // price of the chosen type
  var qty = parseInt(document.getElementById("calcQty").value);        // number typed in the box
  var result = document.getElementById("calcResult");

  // the number of members must be a whole number from 1 to 10
  if (isNaN(qty) || qty < 1 || qty > 10) {
    result.innerHTML = "Please type a number of members from 1 to 10.";
    return;
  }

  var total = price * qty;

  if (document.getElementById("calcAddon").checked) {
    total = total + PROGRAMME_PRICE * qty;
  }

  result.innerHTML = "Total: &euro;" + total.toFixed(2) + " for " + qty + " member(s)";
}

// ---------- Feature 2: join form validation ----------

// helper functions (same idea as the validation lab)
function isEmpty(text) {
  return text === "";
}

function isValidName(text) {
  // letters, spaces, hyphens and apostrophes, 2 to 40 characters
  var pattern = /^[A-Za-z' -]{2,40}$/;
  return pattern.test(text);
}

function isValidEmail(text) {
  // something@something.something with no spaces
  var pattern = /^[^ @]+@[^ @]+\.[A-Za-z]{2,}$/;
  return pattern.test(text);
}

function isValidPhone(text) {
  // 9 to 15 digits, spaces allowed, optional + at the start
  var pattern = /^\+?[0-9 ]{9,15}$/;
  return pattern.test(text);
}

// Runs when the form is submitted. Returns false to stop the page reloading.
function validateForm() {
  var ok = true;

  // clear the old messages first
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("phoneError").innerHTML = "";
  document.getElementById("membershipError").innerHTML = "";
  document.getElementById("termsError").innerHTML = "";
  document.getElementById("successMessage").style.display = "none";

  // --- name ---
  var name = document.getElementById("fullName").value.trim();
  if (isEmpty(name)) {
    document.getElementById("nameError").innerHTML = "Please enter your full name.";
    ok = false;
  } else if (!isValidName(name)) {
    document.getElementById("nameError").innerHTML = "Use letters only, 2 to 40 characters.";
    ok = false;
  }

  // --- email ---
  var email = document.getElementById("email").value.trim();
  if (isEmpty(email)) {
    document.getElementById("emailError").innerHTML = "Please enter your email address.";
    ok = false;
  } else if (!isValidEmail(email)) {
    document.getElementById("emailError").innerHTML = "Enter an email like name@example.com.";
    ok = false;
  }

  // --- phone ---
  var phone = document.getElementById("phone").value.trim();
  if (isEmpty(phone)) {
    document.getElementById("phoneError").innerHTML = "Please enter your phone number.";
    ok = false;
  } else if (!isValidPhone(phone)) {
    document.getElementById("phoneError").innerHTML = "Enter a phone number like 000 000 0000.";
    ok = false;
  }
 
  // --- membership type ---
  var type = document.getElementById("membership").value;
  if (isEmpty(type)) {
    document.getElementById("membershipError").innerHTML = "Please choose a membership type.";
    ok = false;
  }

  // --- terms ---
  if (!document.getElementById("terms").checked) {
    document.getElementById("termsError").innerHTML = "You must agree to the terms.";
    ok = false;
  }

  // --- result ---
  if (ok) {
    var box = document.getElementById("successMessage");
    box.innerHTML = "Thank you, " + name + "! Your " + type + " membership request was received.";
    box.style.display = "block";
  }

  return false;   // there is no server, so we never really submit the form
}
