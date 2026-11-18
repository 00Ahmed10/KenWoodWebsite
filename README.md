enwood Official Maintenance
Website Project | Tabuk, Saudi Arabia

This is the reference README for the Kenwood Official Maintenance website, an Arabic-language website that presents appliance maintenance services and helps customers contact or locate the service center in Tabuk. It also explains how to document, back up, and restore the published website.
Documentation status: The project owner reported that the website is published through GitHub and Cloudflare. The final repository and Cloudflare deployment settings have not been inspected while preparing this document. Details that require verification are marked TBD rather than assumed.

Business Information
Item	Details
Project business name	Kenwood Official Maintenance (كينوود الرسمية للصيانة)
Primary service area	Tabuk, Saudi Arabia
Website language	Arabic (right-to-left / RTL)
Target customers	Individuals, cafes, and restaurants
Phone	0598883393
International phone	+966598883393
Address	Tabuk, Old Al-Manshiyah, Main Street, opposite the Bird Market, next to Al-Shaheen Birds
Google Maps	https://maps.app.goo.gl/w2aeougJH1yCDqzJ9


The name above is the project owner's chosen business name. The name alone does not establish official authorization by a manufacturer or any other company.
Website Goals and Scope
- Present the center's maintenance services and service categories clearly and consistently.
- Make it easy for visitors to contact the center or get directions through Google Maps.
- Explain that customers can bring devices to the service center or arrange pickup and delivery. Fees, coverage areas, and availability must be confirmed directly with the center.
- Support an initial inquiry that includes the problem description, device type, brand, and model. Customers may share photos or videos through an approved communication channel. A final technical assessment is made after inspection.
- Improve the business's local visibility for relevant maintenance searches in Tabuk through useful content and appropriate SEO practices.
Service categories mentioned in the planning documents include coffee machines and cafe/restaurant equipment, electrical and kitchen appliances, ovens and microwaves, vacuum cleaners and heaters, displays and gaming devices, and cameras. Check the published code and approved content to identify which pages and services are actually live.

Outside the agreed scope of the basic version: customer databases, user accounts, online payments, automated confirmed bookings, repair tracking, and employee dashboards. Do not describe these as existing features unless they have actually been implemented and approved.
Project Links and Deployment Status
Item	Value
GitHub repository	TBD - insert the verified repository URL
Production branch	TBD - confirm in Cloudflare Deployments
Live website	TBD - insert the actual production URL
Deployment platform	Cloudflare (Pages or Workers: TBD)
Latest production commit	TBD - use the SHA shown by Cloudflare
Last successful production deployment	TBD
Framework / package manager	TBD - inspect the repository
Build command / output directory	TBD - copy the actual Cloudflare settings


Do not assume that the latest commit on GitHub is the version currently online. Use the commit SHA from the latest successful Cloudflare production deployment to identify the exact published version.

Running the Project Locally
1. Clone the verified GitHub repository:
   git clone <REPOSITORY_URL>
2. Open the cloned folder and inspect its README.md, package.json if present, and any other framework-specific configuration files.
3. Install dependencies and run development/build commands as defined in the actual project scripts. Do not assume the deployed site uses Astro, React, or Next.js simply because one of these technologies appeared in an earlier plan.
4. Never commit credentials or access tokens to Git or add them to this README. Document environment variable names only, not their secret values.
Creating the Final Master Backup
1. In Cloudflare > Project > Deployments, locate the latest successful Production deployment. Record the domain, branch, and commit SHA.
2. Open the corresponding GitHub repository and branch, and confirm that the deployment commit exists.
3. Save a source snapshot at the deployed commit. Do not automatically use the latest commit on the branch; it may contain unpublished changes.
4. Create a Git backup that preserves the available change history, not just the current files.
5. Back up approved logos, images, and external assets that are not already tracked in Git, subject to their usage rights.
6. Document the Cloudflare service type, GitHub connection, domain, build settings, routing, redirects, environment variable names, and relevant DNS configuration. Do not put secret values or access tokens into a publicly accessible backup.
7. Test a preview or restored version, including its routes, images, and contact links, before treating the backup as complete.
Preserving Git History
After cloning the correct repository, run these commands from inside it to create a Git bundle containing the refs and objects available locally:
git fetch --all --tags
git bundle create ../kenwood-history.bundle --all
kenwood-history.bundle can help restore the Git history available in the local clone. It does not contain Cloudflare settings or files stored outside the Git repository. Ensure any required branches or tags have been fetched first; some remote references may not be available locally by default.
Suggested Archive Structure
Kenwood-Master-Backup/
├── source-at-production-commit/  # Source files matching the deployed commit
├── kenwood-history.bundle        # Git history available locally
├── brand-assets/                 # Approved logo, images, and other brand assets
├── deployment-notes.md           # Non-secret deployment settings and notes
├── README.md                     # This document
└── release-record.md             # Domain, branch, commit SHA, release date
This is a suggested backup layout, not a verified representation of the live repository's folder structure.
Version Control and Release Workflow
- Start new changes from a source version confirmed to match production, while accounting for any unpublished work currently in progress.
- Use descriptive Git commits. Avoid overwriting other people's work or using force push without a justified reason.
- Before deploying, review mobile responsiveness, RTL layout, links, images, business details, and service pages.
- Record each release in release-record.md, including its commit SHA and post-deployment verification results.
- Keep the previous approved release available for recovery. A rollback should be assessed before execution rather than treated as automatically safe.
Content and SEO Guidelines
- Keep the business name, address, and phone number consistent with the Google Business Profile.
- Focus on services actually offered in Tabuk. Avoid duplicate location pages and exaggerated coverage claims.
- Do not claim official authorization, warranty terms, genuine parts, fixed prices, or free inspections without verification.
- Review page title and description metadata, headings, canonical URLs, sitemap, robots directives, and relevant LocalBusiness structured data for the actual production environment.
- Opening hours and reviews can change. Confirm them with the center before publishing fixed values.
Earlier Project Documentation
Previous planning documents include plan.md, design.md, and AGENTS.md. These record requirements, decisions, and proposals; they do not prove that every planned feature or technology has been implemented. Resolve discrepancies by checking the actual code and the project owner's most recent decisions.
README prepared: November 19, 2026.
Next action to complete this file: Inspect the actual GitHub repository and the production deployment in Cloudflare, then replace every TBD entry with verified values.
