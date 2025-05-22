// making a get request 

const axios = require('axios');
axios.get('https://jsonplaceholder.typicode.com/posts/1') 
    .then(response => {
        console.log("Using axios get method")
        console.log(response.data); // json response from api 

        
    })
    .catch(error => {
        console.log('error:',error.message);
        
    });

// using with async/await
async function fetchData() {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1'); 
        console.log("Using async/await axios")
        console.log(response.data);
        
    } catch (error) {
        console.error('request failed:', error.message);
        
    }
}

fetchData();


// post request with data 
axios.post('https://jsonplaceholder.typicode.com/posts',{
    title : "hi hello",
    body : 'this is demo',
    userId : 1
})
.then(response => {
    console.log("")
    console.log(response.data);
    
})
.catch(error => {
    console.log('error posting data:', error.message);
    
})