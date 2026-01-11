function createBlogPost() {
    var response = "";
    // Create an object to hold form data
    var jsonData = new Object();
    jsonData.title = document.getElementById("title").value;
    jsonData.author = document.getElementById("author").value;
    jsonData.publishedDate = document.getElementById("published_date").value;
    jsonData.description = document.getElementById("description").value;

    
    // Validate required fields (all must be filled in)
    if (jsonData.title == "" || jsonData.author == "" || jsonData.publishedDate == "" || jsonData.description == "") {
        alert('All fields are required!');
        return; // Stop execution if validation fails
    }
    // Configure the request to POST data to /create-post
    var request = new XMLHttpRequest();
    request.open("POST", "/create-post", true);
    request.setRequestHeader('Content-Type', 'application/json');
    // Define what happens when the server responds
    request.onload = function () {
        response = JSON.parse(request.responseText); // Parse JSON response
        console.log(response)
        // If no error message is returned → success
        if (response.message == undefined) {
            alert('Created Blog Post!');
            // Clear form fields after success
            document.getElementById("title").value = "";
            document.getElementById("author").value = "";
            document.getElementById("published_date").readOnly = true;
            document.getElementById("published_date").value = "";
            document.getElementById("description").value = "";

            // Close modal
            $('#resourceModal').modal('hide');
            // Reload table content
            viewPost();
    } else {
        // Show error if blog post could not be created
        alert('Unable to create Blog post!');
    }
};
// Send the request with JSON-formatted data
request.send(JSON.stringify(jsonData));
}

// Set the date input to today's date (YYYY-MM-DD)
function setDefaultPublishedDate() {
    var input = document.getElementById('published_date');
    if (!input) return;
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    input.value = yyyy + '-' + mm + '-' + dd;
}

// Set on page load
window.addEventListener('load', function () {
    setDefaultPublishedDate();
    viewPost();
});

 // Also set when the modal opens (Bootstrap)
if (window.jQuery) {
    $('#resourceModal').on('show.bs.modal', function () {
        setDefaultPublishedDate();
    });
    // disable
    $('#published_date').prop('disabled', true);
} else {
    // fallback if jQuery not available
    document.getElementById('resourceModal')?.addEventListener('show', setDefaultPublishedDate);
}