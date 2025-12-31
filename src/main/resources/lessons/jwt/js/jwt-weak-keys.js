$(document).ready(function(){
    $.get('JWT/secret/gettoken', function(response) {
        // Sanitize the response to neutralize any HTML/JS injection
        $('#secrettoken').html(escapeHtml(response));
    });
});

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[m];
    });
}

