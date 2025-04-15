localStorage.setItem("Company", "Gammastack");
localStorage.setItem("Location", "Indore");

console.log(localStorage.getItem("Company"));

localStorage.removeItem("Company");

localStorage.clear();

sessionStorage.setItem("Company", "Gammastack");
sessionStorage.setItem("Location", "Indore");

console.log(sessionStorage.getItem("Company"));

sessionStorage.removeItem("Company");

// sessionStorage.clear();

document.cookie = "username = Sam; expires = 16 Apr 2025 12:00:00 UTC"

/*
Session - A session typically refers to data stored on the server during the user's 
interaction with the website. The browser typically only stores a session ID, which is 
sent to the server on each request.
The session lasts as long as the user is interacting with the website or until the session
expires (e.g., the user logs out or after a set period of inactivity).
Scope: Sessions can be used across multiple tabs or even across devices (depending on how
the session is handled by the server). The server can maintain information about the user, 
and the data persists as long as the session is alive.

Cookies - Cookies are small pieces of data that are stored in the browser by the server.
They can hold both session and persistent data.
Session cookies last until the browser is closed (like sessionStorage).
Persistent cookies last until they expire, which can be set by the server. They stay in the 
browser even after it’s closed, unlike session cookies
Scope: Cookies are automatically sent to the server with every HTTP request made to the domain
they belong to. They are domain-specific, meaning cookies can only be accessed by the domain
that created them.

LocalStorage - localStorage is a type of web storage that allows websites to store data in the browser without an
expiration date. Unlike cookies, localStorage doesn’t automatically send data to the server with every 
request.
Data in localStorage persists even after the browser is closed and reopened. It only gets cleared when explicitly 
deleted (either manually by the user or via JavaScript).
Scope: localStorage is domain-specific, meaning data can only be accessed by scripts from the same domain.
It’s also accessible across tabs (so if you have multiple tabs open to the same website, they can share the 
same localStorage data).

*/