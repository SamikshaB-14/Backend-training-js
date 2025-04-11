/* Web APIs - aka Browser APIs are built-in tools provided by the web browser that 
allow JavaScript to interact with the browser, the user's device, and other web services.

Web APIs are not part of JavaScript itself, but they are accessible in the browser 
environment. They provide a bridge between JavaScript and browser features, making 
JavaScript more powerful by allowing it to interact with elements outside of the code 
itself (like the network, the browser, or even the device hardware).

It is capable of - 
DOM Manipulation: Allow JavaScript to modify the HTML and CSS of a webpage.
Events: Let JavaScript respond to user interactions like clicks, typing, etc.
Networking: Enable JavaScript to make HTTP requests to external servers (AJAX, Fetch API).
Timers: Allow JavaScript to execute code after a delay (using setTimeout() and setInterval()).
Storage: Provide a way to store data in the browser (LocalStorage, SessionStorage, IndexedDB).
Geolocation: Access the user's location.
Media: Allow access to the camera, microphone, and display media.

DOM Manipulation (DOM API) e.g
document.getElementById() - is part of the DOM API that allows JavaScript to get an element by its ID.

addEventListener() - listens for user actions (like clicks) and runs the specified function when the action occurs.
*/
// DOM Api
document.getElementById('btn').addEventListener('click', function() {
    document.getElementById('message').textContent = "You clicked the button!";
  });

// web history api
function goBackFunction() {
  window.history.back();
}

// web Geolocation api
let origin = location.origin;
document.getElementById("locationApi").innerHTML = "Window location object: "+origin;

let language = window.navigator.language;
document.getElementById("apiTesting").innerHTML = "Browser language: " + language;

let browser = navigator.appCodeName;
document.getElementById("navigatorApi").innerHTML = "Browser code name is : " + browser;

const x = document.getElementById("getLocationApi");
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    x.innerHTML = "Geolocation is not supported by this browser."
  }
}

function showPosition(position) {
  x.innerHTML = "Latitude : " + position.coords.latitude + 
  "<br>Longitude : " + position.coords.longitude + 
  "<br>Timestamp : " + position.timestamp;
}