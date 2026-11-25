// Import the test function from the Playwright Test package.
import test from "@playwright/test";

//Import test data input in json format 
import fs from "fs";

//Import parse package to parse the CSV input file
import {parse} from "csv-parse/sync";

//Read the CSV input and store in Constant
const csvData=fs.readFileSync("../Data/loginData.csv", "utf-8");

//Convert the CSV input into an array
const csvInput:any=parse (csvData, {columns:true, skip_empty_lines:true});

//Looping to run the same test with multiple inputs
for (let i=0;i<csvInput.length;i++){

// Create an asynchronous test case to verify the Create Lead functionality.
test(`Test to verify the lead with CSV input ${i+1}`, async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto(csvInput[i].url);

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill(csvInput[i].username);

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill(csvInput[i].password);

    // Click the Login button to submit the login form.
    await page.getByRole("button", { name: "Login" }).click();
})
};