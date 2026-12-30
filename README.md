# FileSure — Company Search Application

FileSure is a responsive company-search web application developed using React and Vite. It allows users to search company records using current company names, previous names and company registration numbers.

## Features

- Search by current company name.
- Search by previous company name.
- Search by exact company registration number.
- Fuzzy search to handle spelling mistakes.
- Filter records by state and company status.
- Apply multiple filters together.
- Display company information and distinguish duplicate company names.
- Handle blank previous names and empty search results.
- Clear search and filter selections.
- Responsive user interface.
- CSV dataset integration with loading and error handling.

## Technology Stack

- React
- JavaScript
- Vite
- CSS
- Papa Parse
- Fuse.js
- Node.js and npm

## Dataset

The application was developed and validated using a 600-record CSV dataset containing seven fields:

- Company number
- Current company name
- Previous company name
- State
- Incorporation date
- Company status
- Paid-up capital

The original assignment dataset is not included in this repository pending confirmation of its redistribution permissions.

## Local Setup

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL]
```

Navigate to the project folder:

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

To generate a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Validation

The application underwent manual browser testing across 13 validation categories, including search, fuzzy matching, state and status filters, combined filters, duplicate company names, empty results and page refresh.

## Project Status

Core application development and manual validation are complete. Production deployment and final submission preparation are in progress.

## Developer

Developed as part of a company-search application assignment.