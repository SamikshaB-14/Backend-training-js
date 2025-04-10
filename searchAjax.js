$(document).ready(function () {

    // Common function to fetch and filter data
    function fetchAndFilterUsers(nameQuery, emailQuery) {
        // Perform AJAX request to load users.json
        $.ajax({
            url: 'users.json',
            method: 'GET',
            dataType: 'json',

            success: function (data) {
                let users = data.users;

                // Filter logic: match either by name or email
                let filtered = users.filter(user => {
                    let matchesName = nameQuery.length > 2 && user.name.toLowerCase().includes(nameQuery);
                    let matchesEmail = emailQuery.length > 2 && user.email.toLowerCase().includes(emailQuery);
                    return matchesName || matchesEmail;
                });

                // If users matched, build table
                if (filtered.length > 0) {
                    let table = `
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                </tr>
                            </thead>
                            <tbody>
                    `;
                    filtered.forEach(user => {
                        table += `
                            <tr>
                                <td>${user.name}</td>
                                <td>${user.email}</td>
                            </tr>
                        `;
                    });
                    table += '</tbody></table>';
                    $('#result').html(table);
                } else {
                    $('#result').html('<p>No results found.</p>');
                }
            },
            error: function () {
                $('#result').html('<p style="color:red;">Failed to load user data.</p>');
            }
        });
    }

    // Event listeners on both input fields
    $('#searchName, #searchEmail').on('input', function () {
        let nameQuery = $('#searchName').val().toLowerCase();
        let emailQuery = $('#searchEmail').val().toLowerCase();

        // Only trigger search if one of them has more than 2 characters
        if (nameQuery.length > 2 || emailQuery.length > 2) {
            fetchAndFilterUsers(nameQuery, emailQuery);
        } else {
            $('#result').html('');
        }
    });

});
