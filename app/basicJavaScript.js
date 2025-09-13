// Load Page
document.addEventListener("DOMContentLoaded", function () {
  
  var form = document.getElementById("myForm");
  var displayDiv = document.getElementById("display");

  // Submit Form Event Listener
  form.addEventListener("submit", function (event) {
    // No Refresh
    event.preventDefault();

    // Get Input Field Values
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    // Display Text (Output)
    var output = "<div class='output-box'>" +
                "<h2>Submitted Info:</h2>" +
                "<p><strong>Name:</strong> " + name + "</p>" +
                "<p><strong>Email:</strong> " + email + "</p>" +
                "<p><strong>Message:</strong> " + message + "</p>" +
                "</div>";
        
        displayDiv.innerHTML = output;

    // Clear Form
    form.reset();
  });

});