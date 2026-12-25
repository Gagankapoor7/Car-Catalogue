# SUPA Cars.co: Car Catalogue

A single-page car catalogue site that I built and deployed on Azure. It started as a plain HTML page, and I've been adding to it one feature at a time to learn how cloud deployments work in practice.

![Screenshot](screenshots/Home.png)
![Screenshot](screenshots/Console-1.png)
![Screenshot](screenshots/Console-2.png)
![Screenshot](screenshots/visitors.png)
![Screenshot](screenshots/cosmosdb.png)
![Screenshot](screenshots/Console-3.png)

## Stack
HTML, CSS, JavaScript · Azure Static Web Apps · GitHub Actions

Disclaimer: The code has been written with the help of Ai

## What it does
- Shows a catalogue of six cars with price, engine, gearbox and mileage
- Search box that filters cars by name, engine or gearbox
- Brand dropdown filter, with a "Showing X of 6 cars" counter and a no-results message
- Visitor counter in the footer, stored in a cloud database

## How it works

Browser → Azure Static Web Apps → /api/visits (Azure Function) → Azure Cosmos DB

- The site itself is static HTML, CSS and JavaScript, hosted on Azure Static Web Apps (Free plan).
- When the page loads, it calls an Azure Function at `/api/visits`. The function adds 1 to the count in Cosmos DB and sends back the new total.
- I chose Cosmos DB because the count is just one small document, so a NoSQL database fits well, and the free tier covers it.
- The count is increased inside the database instead of reading and then writing it back, so two visitors arriving at once can't overwrite each other.
- A visitor is only counted once per browser session, so refreshing the page doesn't inflate the number.
- The database connection string is stored in the Static Web App's environment variables. It's not in the code or the repo.

## Tech used
HTML, CSS, JavaScript · Azure Static Web Apps · Azure Functions (Node.js 22) · Azure Cosmos DB (NoSQL) · GitHub Actions · Git and GitHub

## Project structure

├── src/ # the website (index.html, styles.css, script.js, images)
├── api/ # Azure Function for the visitor counter
├── .github/workflows/ # deployment pipeline
└── screenshots/


## How it deploys
Every push to `main` triggers a GitHub Actions workflow that builds the API and publishes the site to Azure. Every pull request gets its own temporary preview URL, so I can test changes before merging.

I work on each feature in its own branch, check the preview, and then merge through a pull request.

## Problems I ran into
- **Deployment kept failing** with "Failure during content distribution". The site files were in the repo root, so Azure was publishing everything (including the API's `node_modules`) as static content. Moving the site into `src/` and pointing the workflow at it fixed it.
- **PowerShell blocked `npm install`** because of the default execution policy. I changed the policy for my user account only.
- **The README screenshot was broken on GitHub** because the file was `Home.png` and I'd written `home.png`. Windows ignores capital letters but GitHub doesn't.

## Known limitations
- The API is public, so anyone could call it repeatedly and push the count up. Rate limiting would be a sensible next step.
- It counts browser sessions, not unique people.

## Live Link
https://brave-grass-035134e00.8.azurestaticapps.net/

## Roadmap
- [x] v1.0 Deploy with CI/CD
- [x] v1.1 Search and filters
- [x] v1.2 View counter (Azure Functions + database)
