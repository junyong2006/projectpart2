function deleteBlogPost(id) {
    if (!confirm("Are you sure you want to delete this blog post?")) {
        return;
    }

    var request = new XMLHttpRequest();
    request.open("DELETE", "/delete-post/" + id, true);
    request.setRequestHeader("Content-Type", "application/json");

    request.onload = function () {
        var response = JSON.parse(request.responseText);
        console.log(response);

        if (response.message === "Blog post deleted") {
            alert("Blog post deleted!");
            viewPost(); 
        } else {
            alert("Unable to delete blog post!");
        }
    };

    request.send();
}
