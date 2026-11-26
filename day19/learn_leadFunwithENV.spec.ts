// Import the test function from the Playwright Test package.
import test from "@playwright/test";

//Import test data input in env format 
import dotenv from "dotenv";
dotenv.config({path:"../.env"});

// Create an asynchronous test case to verify the Create Lead functionality.
test(`Test to verify the lead with ENV input`, async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto(process.env.URL!);

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill(process.env.App_username!);

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill(process.env.App_password!);

    // Click the Login button to submit the login form.
    await page.getByRole("button", { name: "Login" }).click();
});