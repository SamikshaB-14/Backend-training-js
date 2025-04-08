// JQuery
$(document).ready(function() {
    var myElements = $("#id01");
    $("#demo").text("The text from the id01 paragraph is: " + myElements[0].innerHTML + " by using JQuery");
});

const myElement = document.getElementById("id02");
document.getElementById("demo").innerHTML = "The text from the id02 paragraph is: " + myElement.innerHTML + "by using Js";