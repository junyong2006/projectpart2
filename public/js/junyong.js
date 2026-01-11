function viewPost() {
    var response = "";
    var request = new XMLHttpRequest();

    request.open("GET", "/view-posts", true);

    request.onload = function () {
        response = JSON.parse(request.responseText);
        console.log(response);

        var html = "";

        for (var i = 0; i < response.length; i++) {
            html += "<tr>" +
                "<td>" + (i + 1) + "</td>" +

                "<td><a href='blog.html?id=" + response[i].id + "'>" + response[i].title + "</a></td>" +
                "<td>" + response[i].author + "</td>" +
                "<td>" + response[i].publishedDate + "</td>" +
                "<td>" + response[i].description + "</td>" +
                "</tr>";
        }

        document.getElementById("postTableBody").innerHTML = html;
    };

    request.send();
}
