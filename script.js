document.addEventListener("DOMContentLoaded", () => {
    const mainContent = document.getElementById("main-content");

    document.getElementById("signup-link").addEventListener("click", () => {
        mainContent.innerHTML = `
            <h2 style="text-align: center; font-size: 2.5em; margin-top: 40px; color: #333;">Sign Up</h2>
            <form id="signup-form" style="display: flex; flex-direction: column; align-items: center; background-color: #fff; width: 400px; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); margin: 40px auto;">
                <div style="margin-bottom: 15px; width: 100%;">
                    <label for="username" style="font-size: 1.2em; color: #333;">Username:</label>
                    <input type="text" id="username" name="username" required style="width: 100%; padding: 12px; font-size: 1em; border: 2px solid #ccc; border-radius: 4px; margin-top: 5px; outline: none;">
                </div>
                <div style="margin-bottom: 15px; width: 100%;">
                    <label for="password" style="font-size: 1.2em; color: #333;">Password:</label>
                    <input type="password" id="password" name="password" required style="width: 100%; padding: 12px; font-size: 1em; border: 2px solid #ccc; border-radius: 4px; margin-top: 5px; outline: none;">
                </div>
                <button type="submit" style="background-color: slategray; color: snow; font-size: 1.2em; padding: 15px; border: none; border-radius: 8px; cursor: pointer; width: 100%; transition: background-color 0.3s;">Sign Up</button>
            </form>
        `;
        setupSignupForm();
    });

    document.getElementById("login-link").addEventListener("click", () => {
        mainContent.innerHTML = `
            <h2 style="text-align: center; font-size: 2.5em; margin-top: 40px; color: #333;">Login</h2>
            <form id="login-form" style="display: flex; flex-direction: column; align-items: center; background-color: #fff; width: 400px; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); margin: 40px auto;">
                <div style="margin-bottom: 15px; width: 100%;">
                    <label for="username" style="font-size: 1.2em; color: #333;">Username:</label>
                    <input type="text" id="username" name="username" required style="width: 100%; padding: 12px; font-size: 1em; border: 2px solid #ccc; border-radius: 4px; margin-top: 5px; outline: none;">
                </div>
                <div style="margin-bottom: 15px; width: 100%;">
                    <label for="password" style="font-size: 1.2em; color: #333;">Password:</label>
                    <input type="password" id="password" name="password" required style="width: 100%; padding: 12px; font-size: 1em; border: 2px solid #ccc; border-radius: 4px; margin-top: 5px; outline: none;">
                </div>
                <button type="submit" style="background-color: slategray; color: snow; font-size: 1.2em; padding: 15px; border: none; border-radius: 8px; cursor: pointer; width: 100%; transition: background-color 0.3s;">Login</button>
            </form>
        `;
        setupLoginForm();
    });
});

function setupSignupForm() {
    const form = document.getElementById("signup-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        fetch("php/signup.php", {
                method: "POST",
                body: formData,
            })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    alert("You have successfully signed up! You can now log in.");
                    document.getElementById("login-link").click(); // Redirects to login form
                } else {
                    alert("Error during sign-up: " + (data.message || "Unknown error."));
                }
            })
            .catch((error) => {
                alert("An error occurred: " + error.message);
            });
    });
}


function setupLoginForm() {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        fetch("php/login.php", {
                method: "POST",
                body: formData,
            })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    alert("Login successful! Redirecting to your dashboard...");
                    window.location.href = "collaboration.html"; // TO-DO: Redirects to dashboard
                } else {
                    alert("Login failed: " + (data.message || "Invalid username or password."));
                }
            })
            .catch((error) => {
                alert("An error occurred: " + error.message);
            });
    });
}