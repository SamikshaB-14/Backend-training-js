// Javascript

// click event on button with id 'jsButton'
document.getElementById('jsButton').addEventListener('click', function() {
    this.style.backgroundColor = 'lightpink';
});

// Mouse-enter and mouse-leave events on button with id 'jsButton'
document.getElementById('jsButton').addEventListener('mouseenter', function() {
    this.innerText = 'Mouse Entered';
});
document.getElementById('jsButton').addEventListener('mouseleave', function() {
    this.innerText = 'Click Me(Js)';
});

// Event Delegation in js
document.getElementById('parentDiv').addEventListener('click', function(e) {
    if (e.target && e.target.matches('button.dynamicButton')) {
        alert('Dynamically added button clicked: ' + e.target.innerText);
    }
});

// JQuery 

$(document).ready(function() {
    // Click event on button with id 'jqButton' 
    $('#jqButton').on('click', function() {
        $(this).css('background-color', 'lightgreen');
    });

    // Mouse-enter and mouseleave events on button with id 'jqButton'
    $('#jqButton').on('mouseenter', function() {
        $(this).text('Mouse Entered(jq)');
    });

    $('#jqButton').on('mouseleave', function() {
        $(this).text('Click me (Jquery)');
    });

    // Event delegation in jQuery
    $('#parentDiv').on('click', 'button.dynamicButton', function() {
        alert('Dynamically added button clicked: ' + $(this).text());
    });
});