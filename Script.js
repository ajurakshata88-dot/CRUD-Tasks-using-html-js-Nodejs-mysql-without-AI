const registrationForm = document.getElementById("regID");
const apiBaseUrl = "http://localhost:3000";

registrationForm.addEventListener("submit", async event => {
    event.preventDefault();

    const status = document.getElementById("form-status");
    const user = {
        firstname: document.getElementById("FIRSTName").value,
        lastname: document.getElementById("LASTNAME").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    status.textContent = "Registering...";

    try {
        const response = await fetch(`${apiBaseUrl}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        window.location.assign(`${apiBaseUrl}/users.html`);
    } catch (error) {
        console.error("Could not register user:", error);
        status.textContent = error.message || "Could not register user. Please try again.";
    }
});
