// XML Http Requests (AJAX) allows you to send and receive data from external files within
// your Javascript code without refreshing the page or re-running your script.
// 0 - unsent, 1 - open, 2 - head is received, 3 - loading, 4 - done

document.getElementById('loadDataBtn').addEventListener('click', function() {
    // Creating the XMLHttpRequest object 
    // This object allows us to interact with the server asynchronously.
    var xhr = new XMLHttpRequest();

    // Specifying the method (GET), the URL, and whether the request should be asynchronous (true).
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts', true); //public api

    // Set up the onload function to handle the response
    xhr.onload = function() {
        if (xhr.status === 200) {
            // Parse the JSON response from the server
            var posts = JSON.parse(xhr.responseText);

            // Display the data in the container
            var output = '';
            posts.forEach(function(post) {
                output += `<h3>${post.title}</h3><p>${post.body}</p><hr>`;
            });

            document.getElementById('dataContainer').innerHTML = output;
        } else {
            console.error('Error fetching data: ' + xhr.status);
        }
    };

    // The send() method sends the request to the server.
    xhr.send();
});