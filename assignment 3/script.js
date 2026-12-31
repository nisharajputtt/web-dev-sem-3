
function sendRequest() {

    const method = document.getElementById("method").value;
    const route = document.getElementById("route").value.trim();

    let status = 200;
    let body = "";
    let headers = {};

    if (method === "GET" && route === "/") {

        body = "Welcome to Node.js HTTP Server!";

        headers = {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache"
        };

    }

    else if (method === "GET" && route === "/about") {

        body = `
        <html>
        <head><title>About</title></head>
        <body>
            <h1>About Us</h1>
            <p>This is the About page.</p>
        </body>
        </html>`;

        headers = {
            "Content-Type": "text/html",
            "Cache-Control": "public, max-age=60"
        };

    }

    else if (method === "GET" && route === "/info") {

        body = JSON.stringify({
            server: "Node.js HTTP Server",
            method: method,
            route: route,
            port: 3000,
            status: "Running"
        }, null, 2);

        headers = {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
        };

    }

    else {

        status = 404;

        body = JSON.stringify({
            error: "404 Not Found",
            message: "Requested route does not exist"
        }, null, 2);

        headers = {
            "Content-Type": "application/json"
        };
    }

    document.getElementById("status").textContent = status;

    document.getElementById("headers").textContent =
        JSON.stringify(headers, null, 2);

    document.getElementById("response").textContent = body;
}
