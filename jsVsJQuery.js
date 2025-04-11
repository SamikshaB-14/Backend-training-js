/*
1. DOM Selection
JavaScript: Uses getElementById, querySelector, etc. It's native, fast, and modern.
jQuery: Uses $() to easily select elements with clean syntax.

2. Cross-Browser Support
JavaScript: Modern JS works well in all major browsers.
jQuery: Built to handle browser differences automatically.

3. Event Handling
JavaScript: Uses addEventListener, very flexible but longer syntax.
jQuery: Methods like .click() or .on() are shorter and easier.

4. Animations
JavaScript: Requires CSS or requestAnimationFrame(); more efficient.
jQuery: Built-in functions like .fadeIn() make it very easy.

5. AJAX Requests
JavaScript: Uses fetch(), modern and promise-based.
jQuery: $.ajax() is simple and works across older browsers.

6. Code Size & Performance
JavaScript: No extra files; loads faster.
jQuery: Adds extra weight (~90 KB).
*/

$(document).ready(function() {
    // jQuery: Get element by ID (id01) and update the #demo paragraph
    var myElements = $("#id01"); // jQuery way to find element by ID
    $("#demo").text("The text from the id01 paragraph is: " + myElements[0].innerHTML + " by using JQuery<br>");

    // Vanilla JavaScript: Get element by ID (id02) and update the #demo paragraph
    const myElement = document.getElementById("id02"); // JavaScript way to find element by ID
    document.getElementById("demo").innerHTML += "<br>The text from the id02 paragraph is: " + myElement.innerHTML + " by using JS<br>";

    // jQuery: Get all <p> elements (by tag) and update the #demo paragraph
    var allParagraphs = $("p"); // jQuery way to find elements by tag
    $("#demo").append("<br>The text in the first paragraph is: " + allParagraphs[0].innerHTML + " (from jQuery)<br>");

    // Vanilla JavaScript: Get all <p> elements (by tag) and update the #demo paragraph
    const paragraphs = document.getElementsByTagName("p"); // JavaScript way to find elements by tag
    document.getElementById("demo").innerHTML += "<br>The text in the first paragraph is: " + paragraphs[0].innerHTML + " (from JavaScript)<br>";

    // jQuery: Get the text content of element with ID "id02" and update #demo
    var myTextJQuery = $("#id02").text(); // jQuery way to get text
    $("#demo").append("<br>The text from id02 using jQuery is: " + myTextJQuery + "<br>");

    // Vanilla JavaScript: Get the text content of element with ID "id02" and update #demo
    const myTextJS = document.getElementById("id02").textContent; // JavaScript way to get text
    document.getElementById("demo").innerHTML += "<br>The text from id02 using JavaScript is: " + myTextJS + "<br>";

    // jQuery: Change the inner HTML of element with ID "id02"
    $("#id02").html("<p>Hello World! This is changed using jQuery.</p>");

    // Vanilla JavaScript: Change the inner HTML of element with ID "id02"
    document.getElementById("id02").innerHTML = "<p>Hello World! This is changed using JavaScript.</p>";

    // jQuery: Change the font size of element with ID "css"
    $("#css").css("font-size", "35px");

    // Vanilla JavaScript: Change the font size of element with ID "css"
    document.getElementById("css").style.fontSize = "35px";
});
