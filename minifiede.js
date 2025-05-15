/*
When we visit a website, we can view and download all client-side files. we can’t fully prevent someone from 
seeing our JavaScript. We can do,
1. Minification
This is the standard practice:
Makes code smaller → faster loading.
Reduces readability → harder to reverse engineer.

2. Obfuscation
This goes further than minification
Changes variable names to meaningless ones.
Adds junk code or extra loops to confuse readers.
Makes it very hard to debug or understand.

Minification is the process of minimizing code and markup in your web pages and script files. It’s one of the 
main methods used to reduce load times and bandwidth usage on websites. Minification dramatically improves site
speed and accessibility, directly translating into a better user experience.

To minify JS, CSS and HTML files, comments and extra spaces need to be removed, as well as crunch variable 
names so as to minimize code and reduce file size. The minified file version provides the same functionality 
while reducing the bandwidth of network requests.


Obfuscation: This process is employed in order to hide business logic. The code is modified such that it 
becomes unreadable by humans. This makes reverse engineering difficult. Obfuscation is different from encryption
in that computers are still able to understand and execute the code. Obfuscation is accomplished by changing 
the names of variables, functions, and members. The resulting reduction in file size also improves performance,
though this is not the primary goal of obfuscation.
*/

function greet(o) {console.log(`Hi ${o}, nice to meet you.`)}greet("Sam");