# Prompt Vision

Prompt Vision is an intelligent web application that analyzes an uploaded image and generates rich, detailed, and creative prompts for AI art generation, content ideation, or creative writing. Built with a modern tech stack, it offers a seamless and beautiful user experience.

## App Overview

-   **Image-to-Prompt**: Upload any image to get a high-quality, descriptive prompt.
-   **Multiple Styles**: Generate prompts in different styles: Technical, Artistic, Poetic, or structured JSON.
-   **Customization**: Refine results by providing a subject and negative prompts.
-   **Prompt History**: Your last 5 generated prompts are saved locally for easy access.
-   **Daily Limits**: A fair usage policy of 5 prompts per day is enforced using local storage.
-   **Responsive Design**: A beautiful, dark-themed UI that works flawlessly on all devices.

## Tech Stack

-   **Framework**: React 18 with TypeScript
-   **Bundler**: esbuild
-   **Styling**: Tailwind CSS (via CDN)
-   **Animations**: Framer Motion
-   **AI**: Google Gemini API
-   **Hosting**: Vercel

---

## Installation and Local Development

This project uses a CDN for its main dependencies (React, Framer Motion) and a build step for production.

### Prerequisites

-   Node.js (for running scripts)
-   A modern web browser

### Running Locally

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd prompt-vision
    ```

2.  **Serve the project:**
    Because this is a static web app, you can use any simple HTTP server. The easiest way is with the `serve` package or a code editor extension.
    ```bash
    npx serve .
    ```
    This will start a local server, typically at `http://localhost:3000`.

3.  **API Key Note for Local Dev:**
    The application is designed to get the Gemini API Key from an environment variable during a build step. For local development without a build, the API calls will fail. You would need to temporarily hardcode your key in `services/geminiService.ts` for testing purposes (remember to not commit it!).

---

## Vercel Deployment Guide (Step-by-Step)

Deploying to Vercel is straightforward and takes just a few minutes.

### 1. Push to GitHub

Push your project code to a GitHub repository.

### 2. Import Project in Vercel

1.  Sign up or log in to your [Vercel](https://vercel.com) account.
2.  From your dashboard, click **"Add New..."** -> **"Project"**.
3.  Click **"Continue with Git"** and select the GitHub repository you just created.

### 3. Configure the Project

Vercel will automatically detect that this is a web application and suggest settings. You need to configure the build command and the essential environment variable.

1.  **Build & Development Settings:**
    -   **Framework Preset**: Vercel should detect this correctly. If not, select **"Other"**.
    -   **Build Command**: Open the accordion and enter the following command:
        ```bash
        npm install && npm run build
        ```
    -   **Output Directory**: Set this to `dist`.

2.  **Environment Variables:**
    This is the most important step for the application to function.
    -   Click on the **"Environment Variables"** accordion.
    -   Add a new variable:
        -   **Name**: `API_KEY`
        -   **Value**: Paste your Google Gemini API key here.
    -   Ensure the variable is available for all environments.

### 4. Deploy

Click the **"Deploy"** button. Vercel will start the build process. It will:
1.  Install dependencies (`npm install`).
2.  Run the build script from `package.json` (`npm run build`). This bundles your app and safely injects the `API_KEY`.
3.  Deploy the contents of the `dist` directory.

Once deployed, Vercel will provide you with a production URL where you can access your live application.

---

## Folder Structure Overview

```
/
├── components/       # Reusable React components
│   ├── icons/        # SVG icon components
│   └── ...
├── services/         # API call logic (e.g., geminiService.ts)
├── dist/             # Build output directory (created by Vercel)
├── index.html        # Main HTML entry point
├── index.tsx         # Main React application entry point
├── package.json      # Project configuration and scripts
└── README.md         # You are here!
```

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Credits

This application was built by a world-class senior frontend engineer as a demonstration of modern web development practices with the Gemini API.
