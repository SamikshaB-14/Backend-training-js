// Event - All the user actions to which a web page can respond to are known as events.
// click, hover, double click, key press, etc. When an event is triggered, event handler is called.

$(document).ready(function() {

    // selecting the button element with ID 'mybutton'
    var myButton = $('#mybutton');

    // Click event on button
    myButton.on('click', function() {
        alert('Button was clicked!');
    });

    // selecting the paragraph element with id 'myParagraph'
    var paragraph = $('#myParagraph');

    // Click event to change paragraph text color
    paragraph.on('click', function() {
        $(this).css('color', 'red');
    });

    // Double click event on paragraph
    paragraph.on('dblclick', function() {
        alert('Paragraph was double-clicked!');
    });

    // hover event to image element
    var image = $('img');

    // Mouse enter event - change image source
    image.on('mouseenter', function() {
        $(this).attr('src', 'features-of-jquery.png');
    });

    // Mouse leave event - revert image source
    image.on('mouseleave', function() {
        $(this).attr('src', 'event-handling.jpg');
    });

    // Event delegation - helps us handle dynamically added events.
    // selecting parent div
    var parentDiv = $('#parentDiv');

    // Delegating the click event to the parent div for all buttons inside it
    parentDiv.on('click', 'button', function() {
        alert('Parent Div button clicked!');
    });

    // Preventing default browser actions with jQuery
    // selecting the form element
    var form = $('form');

    // Binding a submit event to the form
    form.on('submit', function(event) {
        event.preventDefault();
        alert('Form submission prevented!');
    });

    // Keyboard event - logs the key that was pressed
    $(document).on('keydown', function(e) {
        console.log('Key pressed: ', e.key);
    });

    // Focus and blur events on input element
    var inputField = $('#sampleInput');

    inputField.on('focus', function() {
        $(this).css('background-color', 'lightyellow');
    });

    inputField.on('blur', function() {
        $(this).css('background-color', '');
    });

    // Change event on select element
    var dropdown = $('#sampleSelect');

    dropdown.on('change', function() {
        alert('Selection changed to: ' + $(this).val());
    });

    // Window resize event
    $(window).on('resize', function() {
        console.log('Window was resized!');
    });

    // Scroll event
    $(window).on('scroll', function() {
        console.log('Page is scrolling!');
    });

});
