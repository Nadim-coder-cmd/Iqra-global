// // Install dependencies:
// // npm install express nodemailer cors body-parser dotenv

// require("dotenv").config();

// const express = require("express");
// const nodemailer = require("nodemailer");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // POST /send-email route - handles the student registration form submission
// app.post("/send-email", async (req, res) => {
//   const {
//     firstName,
//     lastName,
//     age,
//     phone,
//     gender,
//     country,
//     city,
//     course,
//     email,
//   } = req.body;

//   try {
//     // Configure transporter using credentials from environment variables
//     // (see .env.example) so secrets are never committed to source control.
//     // Defaults to Microsoft 365 / Office 365 SMTP (smtp.office365.com), since
//     // the live domain's mailbox (register@iqra-global.com) is a GoDaddy M365
//     // business email. Override SMTP_HOST/SMTP_PORT if you switch providers.
//     let transporter = nodemailer.createTransport({
//       host: process.env.SMTP_HOST || "smtp.office365.com",
//       port: Number(process.env.SMTP_PORT) || 587,
//       secure: false, // M365 uses STARTTLS on port 587, not implicit TLS
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const fullName = [firstName, lastName].filter(Boolean).join(" ") || "Unknown";
//     const recipient = process.env.EMAIL_TO || "admin@iqra-global.com";
//     const location = [city, country].filter(Boolean).join(", ");

//     // Email options
//     let mailOptions = {
//       from: `"Iqra Foundation Website" <${process.env.EMAIL_USER}>`,
//       replyTo: email || undefined,
//       to: recipient,
//       subject: `New Registration: ${fullName}`,
//       text:
//         `New student registration received:\n\n` +
//         `Name: ${fullName}\n` +
//         `Age: ${age || "N/A"}\n` +
//         `Phone Number: ${phone || "N/A"}\n` +
//         `Gender: ${gender || "N/A"}\n` +
//         `Country: ${country || "N/A"}\n` +
//         `City: ${city || "N/A"}\n` +
//         `Course: ${course || "N/A"}\n` +
//         `Email: ${email || "N/A"}\n`,
//       html: `
//         <h2>New Student Registration</h2>
//         <p><b>Name:</b> ${fullName}</p>
//         <p><b>Age:</b> ${age || "N/A"}</p>
//         <p><b>Phone Number:</b> ${phone || "N/A"}</p>
//         <p><b>Gender:</b> ${gender || "N/A"}</p>
//         <p><b>Location:</b> ${location || "N/A"}</p>
//         <p><b>Country:</b> ${country || "N/A"}</p>
//         <p><b>City:</b> ${city || "N/A"}</p>
//         <p><b>Course:</b> ${course || "N/A"}</p>
//         <p><b>Email:</b> ${email || "N/A"}</p>
//       `,
//     };

//     // Send email
//     await transporter.sendMail(mailOptions);

//     res.status(200).json({ success: true, message: "Email sent!" });
//   } catch (error) {
//     console.error("Error sending email:", error);
//     res.status(500).json({ success: false, message: "Failed to send email." });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });




require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const fs = require("fs");
const path = require("path");
const dns = require("dns").promises;
const express = require("express");
const cors = require("cors");
const {
  initDb,
  saveRegistration,
  DuplicateRegistrationError,
} = require("./db");
const {
  ConfidentialClientApplication,
} = require("@azure/msal-node");

// Company logo embedded inline in the confirmation email
const LOGO_CID = "iqra-logo";
const LOGO_BASE64 = (() => {
  try {
    return fs
      .readFileSync(path.join(__dirname, "assets", "logo.png"))
      .toString("base64");
  } catch (error) {
    console.warn("Logo not found; emails will be sent without it.");
    return null;
  }
})();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "16kb" }));

// Validate environment variables
const requiredVariables = [
  "TENANT_ID",
  "CLIENT_ID",
  "CLIENT_SECRET",
  "EMAIL_USER",
  "EMAIL_TO",
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing environment variable: ${variable}`
    );
  }
}

// Microsoft Entra authentication configuration
const msalClient = new ConfidentialClientApplication({
  auth: {
    clientId: process.env.CLIENT_ID,

    authority:
      `https://login.microsoftonline.com/` +
      process.env.TENANT_ID,

    clientSecret: process.env.CLIENT_SECRET,
  },
});

// Obtain Microsoft Graph access token
async function getAccessToken() {
  const result =
    await msalClient.acquireTokenByClientCredential({
      scopes: ["https://graph.microsoft.com/.default"],
    });

  if (!result?.accessToken) {
    throw new Error("Unable to obtain access token");
  }

  return result.accessToken;
}

// Send email using Microsoft Graph
async function sendEmail(
  subject,
  content,
  replyTo,
  {
    to = process.env.EMAIL_TO,
    contentType = "Text",
    attachments,
  } = {}
) {
  const accessToken = await getAccessToken();

  const sender = encodeURIComponent(
    process.env.EMAIL_USER
  );

  const message = {
    subject: subject,

    body: {
      contentType: contentType,
      content: content,
    },

    toRecipients: [
      {
        emailAddress: {
          address: to,
        },
      },
    ],
  };

  if (attachments) {
    message.attachments = attachments;
  }

  if (replyTo) {
    message.replyTo = [
      {
        emailAddress: {
          address: replyTo,
        },
      },
    ];
  }

  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${sender}/sendMail`,
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message: message,
        saveToSentItems: true,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();

    throw new Error(
      `Microsoft Graph error ${response.status}: ${error}`
    );
  }

  console.log("Email accepted by Microsoft Graph");
}

// ---------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------
const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PARENT_AGE_LIMIT = 14;

const isFilled = (value) =>
  typeof value === "string" && value.trim() !== "";

// Confirms the email's domain can actually receive mail
// (has MX records, or falls back to an A/AAAA record).
async function emailDomainExists(email) {
  const domain = email.split("@").pop();

  try {
    const mx = await dns.resolveMx(domain);
    if (mx.length > 0) return true;
  } catch (error) {
    if (
      error.code !== "ENODATA" &&
      error.code !== "ENOTFOUND"
    ) {
      // Temporary DNS trouble: don't block a real user.
      console.warn(
        "DNS lookup issue for",
        domain,
        error.code
      );
      return true;
    }
  }

  try {
    const addresses = await dns.resolve(domain);
    return addresses.length > 0;
  } catch (error) {
    return !(
      error.code === "ENODATA" ||
      error.code === "ENOTFOUND"
    );
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Builds the automatic confirmation email sent to the registrant
function buildConfirmationEmail({ greetingName, course }) {
  const name = escapeHtml(greetingName);
  const program = escapeHtml(course);

  const html = `
<div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #222; line-height: 1.6;">
  <div style="text-align: center; padding: 16px 0;">
    <img src="cid:${LOGO_CID}" alt="Iqra Foundation" width="120" style="display: inline-block;" />
  </div>
  <p><strong>Dear ${name},</strong></p>
  <p>Asalaamualaykum Warahmatullahi Wabarakatuhu.</p>
  <p>Jazakumullahu Khairan for signing up for <strong>${program}</strong>. We are excited to have you in our classes and pray to Allah that he grants us sincerity of intention and acceptance in all that is taught and learnt.</p>
  <p>We are currently reviewing all applications and will be in touch with you shortly via email/phone with further details on class start date/timings inshallah. We appreciate your patience.</p>
  <p style="margin-top: 32px;">(Shaykh) Nadim Patel<br/>Iqra Admin/Organizer</p>
</div>`.trim();

  const attachments = [];

  if (LOGO_BASE64) {
    attachments.push({
      "@odata.type": "#microsoft.graph.fileAttachment",
      name: "logo.png",
      contentType: "image/png",
      contentBytes: LOGO_BASE64,
      contentId: LOGO_CID,
      isInline: true,
    });
  }

  return { html, attachments };
}

// Student registration endpoint
app.post("/send-email", async (req, res) => {
  const {
    firstName,
    lastName,
    age,
    phone,
    gender,
    country,
    city,
    course,
    email,
    parentName,
  } = req.body || {};

  // ----- Required-field validation -----
  const errors = {};

  const ageNumber = Number(age);
  const ageValid =
    (typeof age === "string" || typeof age === "number") &&
    String(age).trim() !== "" &&
    Number.isInteger(ageNumber) &&
    ageNumber > 0 &&
    ageNumber < 120;

  if (!isFilled(firstName)) errors.firstName = "First name is required.";
  if (!isFilled(lastName)) errors.lastName = "Last name is required.";
  if (!ageValid) errors.age = "Please enter a valid age.";
  if (!isFilled(phone)) errors.phone = "Phone number is required.";
  if (!isFilled(gender)) errors.gender = "Please select a gender.";
  if (!isFilled(country)) errors.country = "Please select a country.";
  if (!isFilled(city)) errors.city = "Please select a city.";
  if (!isFilled(course)) errors.course = "Please select a course.";

  const isMinor = ageValid && ageNumber < PARENT_AGE_LIMIT;
  if (isMinor && !isFilled(parentName)) {
    errors.parentName =
      "Parent/guardian name is required for students under 14.";
  }

  if (!isFilled(email) || !EMAIL_REGEX.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  // Keep values within the database column sizes
  const maxLengths = {
    firstName: 100,
    lastName: 100,
    parentName: 150,
    country: 100,
    city: 100,
    phone: 30,
    email: 190,
    course: 40,
  };
  for (const [field, max] of Object.entries(maxLengths)) {
    const value = req.body[field];
    if (
      !errors[field] &&
      typeof value === "string" &&
      value.trim().length > max
    ) {
      errors[field] = `Must be ${max} characters or fewer.`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Please correct the highlighted fields.",
      errors,
    });
  }

  // ----- Confirm the email domain really exists -----
  if (!(await emailDomainExists(email.trim()))) {
    return res.status(400).json({
      success: false,
      message: "Please correct the highlighted fields.",
      errors: {
        email:
          "This email address doesn't appear to exist. Please check it.",
      },
    });
  }

  // ----- Save the registration to the database -----
  let savedToDatabase = false;

  try {
    const id = await saveRegistration({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: ageNumber,
      parentName: isMinor ? parentName.trim() : null,
      gender: gender.trim(),
      country: country.trim(),
      city: city.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      course: course.trim(),
    });
    savedToDatabase = id !== null;
  } catch (error) {
    if (error instanceof DuplicateRegistrationError) {
      return res.status(409).json({
        success: false,
        message: "Already registered.",
        errors: {
          email:
            "This email is already registered for this course.",
        },
      });
    }
    // Don't lose the registrant: the admin email below still carries
    // their details. Log the problem and flag it in that email.
    console.error("Database save failed:", error.message);
  }

  try {
    const fullName =
      `${firstName} ${lastName}`.trim();

    const subject =
      `New Registration: ${fullName}`;

    const content = `
New Student Registration

Name: ${fullName}
Age: ${age || "N/A"}${isMinor ? `\nParent/Guardian: ${parentName.trim()}` : ""}
Phone Number: ${phone || "N/A"}
Gender: ${gender || "N/A"}
Country: ${country || "N/A"}
City: ${city || "N/A"}
Course: ${course || "N/A"}
Email: ${email}

Submitted through the Iqra Global website.${
      require("./db").isConfigured && !savedToDatabase
        ? "\n\nWARNING: this registration could NOT be saved to the database. Please record it manually."
        : ""
    }
    `.trim();

    await sendEmail(subject, content, email.trim());

    // Automatic confirmation to the registrant. A failure here is
    // logged but doesn't fail the registration (admin already notified).
    try {
      const { html, attachments } = buildConfirmationEmail({
        greetingName: isMinor ? parentName.trim() : fullName,
        course: course.trim(),
      });

      await sendEmail(
        "Jazakumullahu Khairan for registering with Iqra Foundation",
        html,
        process.env.EMAIL_TO,
        {
          to: email.trim(),
          contentType: "HTML",
          attachments,
        }
      );
    } catch (confirmationError) {
      console.error(
        "Error sending confirmation email:",
        confirmationError.message
      );
    }

    res.status(200).json({
      success: true,
      message: "Email sent!",
    });

  } catch (error) {
    console.error("Error sending email:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to send email.",
    });
  }
});

// Serve the built React front-end (front-end/build) from the same server
const FRONTEND_BUILD = path.join(__dirname, "..", "front-end", "build");

if (fs.existsSync(FRONTEND_BUILD)) {
  app.use(express.static(FRONTEND_BUILD));

  // Single-page-app fallback so routes like /registration work on refresh
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    res.sendFile(path.join(FRONTEND_BUILD, "index.html"));
  });
} else {
  console.warn("front-end/build not found; run `npm run build` first.");
}

// Start Express server (after the database table is ready)
initDb().finally(() => {
  app.listen(PORT, () => {
    console.log(
      `Server running on http://localhost:${PORT}`
    );
  });
});
