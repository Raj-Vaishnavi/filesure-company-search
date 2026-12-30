# FileSure — Company Search Application

**FileSure** is a responsive company-search web application built using React and Vite. It helps users find company records using current company names, previous names and company registration numbers.

## Live Demo

Visit the deployed application: https://filesure-company-search-gas3.vercel.app/

GitHub Repository: https://github.com/Raj-Vaishnavi/filesure-company-search

## Features

- Search by current company name.
- Search by previous company name.
- Search by company registration number.
- Fuzzy search to handle spelling mistakes.
- Filter companies by state and status.
- Apply multiple filters together.
- Display company information and distinguish duplicate company names.
- Handle blank previous names and empty search results.
- Clear search and filter selections.
- Responsive user interface.
- CSV dataset integration with loading and error handling.

## Technology Stack

- React — User interface
- JavaScript — Application logic
- Vite — Development and build tooling
- CSS — Styling and responsive layout
- Papa Parse — CSV parsing
- Fuse.js — Fuzzy search
- Node.js and npm — Runtime and package management
- Git and GitHub — Version control
- Vercel — Deployment

## Dataset

The application uses a CSV dataset containing 600 company records and seven fields:

- Company number
- Current company name
- Previous company name
- State
- Incorporation date
- Company status
- Paid-up capital in INR

## Project Setup

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Raj-Vaishnavi/filesure-company-search.git
```

Navigate into the project:

```bash
cd filesure-company-search
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Production Build

Generate the production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Validation

The application was manually tested across 13 validation categories:

1. Current company name search
2. Previous company name search
3. Exact company-number search
4. Fuzzy spelling search
5. State filters
6. Company-status filters
7. Blank previous names
8. Company detail verification
9. Combined filters
10. No-results handling
11. Duplicate company names
12. Case and whitespace handling
13. Page refresh and dataset reload

All 13 categories passed during browser testing.

## Deployment

The application is deployed using Vercel and connected to the GitHub repository.

## Developer

Developed as part of a company-search application assignment.