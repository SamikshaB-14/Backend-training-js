// Create a program that will take input from user like userName, firstName, lastName 
// and address store that in local storage and when user click on retrieve record button 
// that will display values stored in local storage.

document.getElementById('save').addEventListener('click', function() {
    const userName = document.getElementById('userName').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const address = document.getElementById('address').value;
    localStorage.setItem('userName', userName);  // Saving data to LocalStorage
    localStorage.setItem('firstName', firstName);
    localStorage.setItem('lastName', lastName);
    localStorage.setItem('address', address);
  });

document.getElementById('retrieve').addEventListener('click', function() {
    const savedUserName = localStorage.getItem('userName');  // Retrieving data from LocalStorage
    const savedFirstName = localStorage.getItem('firstName');
    const savedLastName = localStorage.getItem('lastName');
    const savedAddress = localStorage.getItem('address');
    document.getElementById('greeting').innerHTML = savedUserName ? `Hello, ${savedUserName}!<br>
    First Name : ${savedFirstName}<br>
    Last Name : ${savedLastName}<br>
    Address : ${savedAddress}` : "No name saved.";
});

/*
localStorage.setItem() stores data (in this case, a name) in the browser's local storage.

localStorage.getItem() retrieves the saved data when needed.
*/