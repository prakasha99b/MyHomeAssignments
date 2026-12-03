//Import axios from axios library
import axios from "axios";

//creating issue with Playwright API in Jira
async function createIssue(){

    const response=await axios.post("https://prakasha99b.atlassian.net/rest/api/2/issue",
        {
    "fields":{
        "project": {
            "key": "KAN"
        },
        "issuetype": {
            "name": "Task"
        },
        "summary": "Login page issue created by Playwright API",
        "description": "Detailed description regarding the issue"
    }
},
{
    headers: {
        "Content-Type": "application/json"
    },
    auth:{
        "username": "prakasha99b@gmail.com",
        "password": "ATATT3xFfGF07KGyUbnaEddX0E9SdQP1VLF1TkFcVgVCxdF0UXrEXMrLX2j6h5Ng5XShR0iZsKewilfYbGB7R-O_tE0XRfj-irBQl5JJfSC0ms6g-8J7GiRTHQWxAgC6kUobTkUqjYLgNwQ5fZa31gAV_D7g63tDVLA93ikptI1U-VFqLOyFjAY=2C7AE9A9"
    }
}
);
console.log(response.status);
}
createIssue();