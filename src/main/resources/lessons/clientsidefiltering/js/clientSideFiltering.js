var dataFetched = false;

// Escape special HTML characters to prevent XSS
function escapeHTML(str) {
    if (typeof str !== 'string') { return str; }
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#39;');
}


function selectUser() {

    var newEmployeeID = $("#UserSelect").val();
    document.getElementById("employeeRecord").innerHTML = document.getElementById(newEmployeeID).innerHTML;
}

function fetchUserData() {
    if (!dataFetched) {
        dataFetched = true;
        ajaxFunction(document.getElementById("userID").value);
    }
}

function ajaxFunction(userId) {
    $.get("clientSideFiltering/salaries?userId=" + userId, function (result, status) {
        var html = "<table border = '1' width = '90%' align = 'center'>";
        html = html + '<tr>';
        html = html + '<td>UserID</td>';
        html = html + '<td>First Name</td>';
        html = html + '<td>Last Name</td>';
        html = html + '<td>SSN</td>';
        html = html + '<td>Salary</td>';
        html = html + '</tr>';

        for (var i = 0; i < result.length; i++) {
            html = html + '<tr id = "' + escapeHTML(result[i].UserID) + '">';
            html = html + '<td>' + escapeHTML(result[i].UserID) + '</td>';
            html = html + '<td>' + escapeHTML(result[i].FirstName) + '</td>';
            html = html + '<td>' + escapeHTML(result[i].LastName) + '</td>';
            html = html + '<td>' + escapeHTML(result[i].SSN) + '</td>';
            html = html + '<td>' + escapeHTML(result[i].Salary) + '</td>';
            html = html + '</tr>';
        }
        html = html + '</table>';

        var newdiv = document.createElement("div");
        newdiv.innerHTML = html;
        var container = document.getElementById("hiddenEmployeeRecords");
        container.appendChild(newdiv);
    });
}
