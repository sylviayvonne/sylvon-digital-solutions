# Sylvon Digital Solutions Website

Official website for **Sylvon Digital Solutions**, built with Next.js, React, TypeScript and Tailwind CSS.

## 1. Project Overview

This project is a modern, responsive business website designed to showcase Sylvon Digital Solutions' services, portfolio, company information and contact options.

### Technologies Used

- **Next.js** – React framework
- **React** – User interface development
- **TypeScript** – Type-safe development
- **Tailwind CSS** – Styling and responsive design
- **Resend** – Contact form email delivery
- **pnpm** – Package management

## 2. Prerequisites

Before installing the project, ensure you have:

- Node.js (version 20.9 or later; an active LTS release is recommended).
- pnpm (version 12.3.4).
- Git.
- Visual Studio Code or another code editor.
- A Resend account for contact form email notifications.

## 3. Installation and Setup

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/sylviayvonne/sylvon-digital-solutions.git
```

Navigate into the project directory:

```bash
cd sylvon-digital-solutions
```

### Step 2: Install Dependencies

Install the project dependencies:

```bash
pnpm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory of the project.

Copy the required environment variable names from `.env.example` and provide their corresponding values.

For Resend email integration, configure:

```env
RESEND_API_KEY=re_your_actual_api_key
```

Replace the placeholder with your actual Resend API key.

**Important:**
- Never upload `.env.local` to GitHub.
- Never expose your API key in frontend code.
- Keep all secret credentials in environment variables.
- Use a verified sending domain for production email delivery.

### Step 4: Run the Development Server

Start the application:

```bash
pnpm dev
```

Open your browser and visit:

http://localhost:3000

The website should now be running locally.

## 4. Available Commands

| Command | Description |
|---|---|
| `pnpm install` | Installs project dependencies |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Creates a production build |
| `pnpm start` | Runs the production server |

To test the production build:

```bash
pnpm build
pnpm start
```

## 5. Contact Form and Email Configuration

The website uses Resend for contact form email notifications.

To enable email delivery:

1. Create an account at https://resend.com.
2. Generate an API key with Sending access.
3. Add the API key to `.env.local`.
4. Configure the sender and recipient settings required by the contact API.
5. Verify your sending domain for production email delivery.
6. Test the contact form to confirm that messages are delivered successfully.

Restart the development server after changing environment variables.

## 6. Project Structure

```text
sylvon-digital-solutions/
│
├── app/                  # Next.js application and pages
│   └── api/              # API routes, including contact
│
├── components/           # Reusable UI components
│   └── ui/               # UI components
│
├── lib/                  # Utilities, CMS and application logic
│
├── public/               # Static assets and images
│   └── images/           # Website images and logos
│
├── scripts/              # Project scripts
│
├── .v0-cms/              # CMS content
│
├── .env.example          # Environment variable template
├── .gitignore            # Git ignored files
├── next.config.mjs       # Next.js configuration
├── package.json          # Project dependencies and scripts
├── pnpm-lock.yaml        # Dependency lockfile
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

## 7. Running the Project Locally

After completing the installation and configuration steps, use:

```bash
pnpm dev
```

The application will be available at:

http://localhost:3000

To stop the development server, press `Ctrl + C` in the terminal.

## 8. Version Control

This project uses Git and GitHub for source code management.

To upload new changes:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

## 9. Security Notes

- Do not commit `.env.local` or files containing secrets.
- Do not expose API keys or private credentials.
- Keep dependencies updated.
- Use environment variables for sensitive configuration.

---

**Developed and maintained by Sylvon Digital Solutions.**
