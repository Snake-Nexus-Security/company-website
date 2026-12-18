SNAKE NEXUS SECURITY (PTY) LTD — WEBSITE v5.2
Netlify-ready static site | December 2026

DEPLOY TO EXISTING NETLIFY SITE
1. Open the existing Snake Nexus Security project in Netlify. Check your current plan and Forms usage; do not upgrade or enable paid add-ons.
2. Go to Forms, and enable Form detection if it is disabled. Do this BEFORE the new deploy.
3. Extract the ZIP into a new folder. The root must contain index.html. Keep the previous deployment for rollback.
4. Drag the extracted folder into the existing project's Deploys dropzone. Do not create a different site. No npm install or build step is required.
5. In Forms, confirm that the project-enquiry form is detected.
6. Open Forms > Submission notifications > Add notification. Choose email notification, select project-enquiry, and enter snakenexusdev@gmail.com. Confirm the recipient email if prompted. If the address is not accepted, use the email associated with the Netlify team or check submissions from the dashboard.
7. Open the deployed site and submit a realistic test enquiry with your own email address. Confirm that the thank-you page appears AND that the submission is listed in Forms and the notification arrives. Check Spam submissions if the test is filtered.
8. Check mobile navigation, portfolio filters, gallery, and the email draft fallback. If form detection or delivery does not work, email enquiries remain available, and you can roll back to the previous deployment.

FORM HANDLING
- Direct submission uses standard HTML POST with Netlify Forms. No custom server or paid third-party form service is needed; Netlify plan limits still apply.
- Netlify form: project-enquiry. Fields: name, organization, email, service, engagement, budget, deadline, brief.
- Netlify honeypot field is included to assist spam filtering. This is not a guarantee against spam.
- The confirmation page is noindex and excluded from the sitemap. A submission does not constitute a contract.
- Optional email-draft and copy fallback remains available. No automatic email is sent by this fallback; the visitor must send it.
- The form is intended for basic contact and project information. No passwords, sensitive data or attachments should be submitted.
- The public data-use notice describes the stated enquiry handling. Review your privacy practices before collecting enquiries. Netlify dashboard form detection, email notifications and live acceptance have NOT been configured or verified in this package.

Official Netlify documentation:
https://docs.netlify.com/manage/forms/setup/
https://docs.netlify.com/manage/forms/notifications/
https://docs.netlify.com/manage/forms/usage-and-billing/

No original registration number is published. Company email: snakenexusdev@gmail.com.
The sitemap lists the homepage and both product pages.
Backup: keep the previous website ZIP and deploy version intact.

PROJECT STATUS & ASSETS
- All 13 project entries, ten legal notice articles and existing logo retained.
- The four Guition photos are the owner's original public hardware-validation photographs (16 Dec 2026), referenced in the Bruce PR discussion. They document display/menu rendering, not full-feature validation.
- The OS desktop and Lucy portrait are concept artwork previously created for Snake Nexus; they are visibly labeled as illustrative, not product screenshots.
- Snake Nexus OS and Lucy AI have dedicated pages with development limitations. Neither is represented as a released commercial product.
- The submitted Bruce board PR is not described as merged. DisplayDrivers PRs #5 and #6 are described as merged.
- Circuit motion honors reduced-motion preferences and pauses offscreen/in hidden tabs.
- Essential navigation, all portfolio content, downloadable photos and milestone details remain usable without JavaScript.
- The original legal notice text is retained, including the company name and updated business email. It is not legal advice.

Version 5.1: Expanded the company profile, mission and approach to client delivery. Google ownership verification HTML is retained at the site root (do not rename or remove it during future deployments).

Version 5.2: Direct client enquiry form, dedicated confirmation page, email fallback, clear data-use notice and company GitHub link. Existing portfolio, logo, product pages, legal articles, sitemap and Google ownership verification are retained.
