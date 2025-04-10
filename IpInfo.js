// Write a program to get your public ip info using Ajax and display it on the page Dynamically.

$(document).ready(function () {
    $('#getIpBtn').on('click', function () {
        $('#ipInfo').html('<em>Loading...</em>');

        $.ajax({
            url: 'http://ip-api.com/json/',
            method: 'GET',
            success: function (data) {
                const html = `
                    <h3>Your IP Info</h3>
                    <p><strong>IP:</strong> ${data.query}</p>
                    <p><strong>City:</strong> ${data.city}</p>
                    <p><strong>Region:</strong> ${data.regionName}</p>
                    <p><strong>Country:</strong> ${data.country}</p>
                    <p><strong>ISP:</strong> ${data.isp}</p>
                    <p><strong>Timezone:</strong> ${data.timezone}</p>
                `;
                $('#ipInfo').html(html);
            },
            error: function () {
                $('#ipInfo').html('<p style="color:red;">Error fetching IP info.</p>');
            }
        });
    });
});