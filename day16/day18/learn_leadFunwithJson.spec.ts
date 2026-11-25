// Import the test function from the Playwright Test package.
import test from "@playwright/test";

//Import test data input in json format 
import loginData from "../Data/loginData.json";

//Looping to run the same test with multiple inputs
for (let i=0;i<loginData.length;i++){

// Create an asynchronous test case to verify the Create Lead functionality.
test(`Test to verify the lead with Json input ${i+1}`, async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto(loginData[i].url);

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill(loginData[i].username);

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill(loginData[i].password);

    // Click the Login button to submit the login form.
    await page.getByRole("button", { name: "Login" }).click();
})
};