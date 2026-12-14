
require("dotenv").config();

const {
  ConfidentialClientApplication,
} = require("@azure/msal-node");

const client = new ConfidentialClientApplication({
  auth: {
    clientId: process.env.CLIENT_ID,

    authority:
      `https://login.microsoftonline.com/` +
      process.env.TENANT_ID,

    clientSecret: process.env.CLIENT_SECRET,
  },
});

async function testGraph() {
  try {
    console.log("Requesting access token...");

    const result =
      await client.acquireTokenByClientCredential({
        scopes: ["https://graph.microsoft.com/.default"],
      });

    if (!result?.accessToken) {
      throw new Error("No access token received");
    }

    console.log("Authentication successful!");

    const sender = encodeURIComponent(
      process.env.EMAIL_USER
    );

    console.log("Sending test email...");

    const response = await fetch(
      `https://graph.microsoft.com/v1.0/users/${sender}/sendMail`,
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${result.accessToken}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: {
            subject: "Iqra Global - Microsoft Graph Test",

            body: {
              contentType: "Text",
              content:
                "Microsoft Graph email integration is working.",
            },

            toRecipients: [
              {
                emailAddress: {
                  address: process.env.EMAIL_TO,
                },
              },
            ],
          },

          saveToSentItems: true,
        }),
      }
    );

    console.log("HTTP status:", response.status);

    if (response.status === 202) {
      console.log("SUCCESS: Test email accepted!");
    } else {
      console.log(await response.text());
    }

  } catch (error) {
    console.error("Test failed:", error.message);
  }
}

testGraph();
