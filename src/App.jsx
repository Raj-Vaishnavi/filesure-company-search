
import { useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
import Fuse from 'fuse.js'
import companiesCsv from './data/companies.csv?raw'
import './App.css'

const REQUIRED_COLUMNS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
]

// Convert CSV rows into the format used by the existing UI.
function mapCompanyRows(rows) {
  return rows
    .filter((row) => row.company_number?.trim() && row.name?.trim())
    .map((row) => {
      const capitalValue = Number(
        String(row.paid_up_capital_inr ?? '').replace(/,/g, '').trim()
      )

      return {
        id: row.company_number.trim(),
        number: row.company_number.trim(),
        name: row.name.trim(),
        oldName: row.old_name?.trim() || '',
        state: row.state?.trim() || 'Not available',
        incorporated: row.incorporated?.trim() || 'Not available',
        status: row.status?.trim() || 'Not available',
        capital: Number.isFinite(capitalValue)
          ? `₹${capitalValue.toLocaleString('en-IN')}`
          : row.paid_up_capital_inr?.trim() || 'Not available',
      }
    })
}

function App() {
  const [companies, setCompanies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedState, setSelectedState] = useState('All States')
  const [selectedStatus, setSelectedStatus] = useState('All Statuses')

  // Load and parse the local CSV file.
  useEffect(() => {
    setIsLoading(true)
    setLoadError('')

    Papa.parse(companiesCsv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),

      complete: (results) => {
        const headers = results.meta.fields || []
        const missingColumns = REQUIRED_COLUMNS.filter(
          (column) => !headers.includes(column)
        )

        if (missingColumns.length > 0) {
          setLoadError(
            `CSV is missing required columns: ${missingColumns.join(', ')}`
          )
          setIsLoading(false)
          return
        }

        const mappedCompanies = mapCompanyRows(results.data)

        if (mappedCompanies.length === 0) {
          setLoadError('No valid company records were found in the CSV file.')
          setIsLoading(false)
          return
        }

        setCompanies(mappedCompanies)
        setIsLoading(false)
      },

      error: (error) => {
        setLoadError(`Unable to load company data: ${error.message}`)
        setIsLoading(false)
      },
    })
  }, [])

  // Create the fuzzy-search index from the loaded CSV records.
  const fuse = useMemo(() => {
    return new Fuse(companies, {
      keys: [
        { name: 'name', weight: 0.45 },
        { name: 'oldName', weight: 0.35 },
        { name: 'number', weight: 0.20 },
      ],
      threshold: 0.35,
      ignoreLocation: true,
      minMatchCharLength: 2,
    })
  }, [companies])

  // Get unique states and statuses from the actual CSV records.
  const states = useMemo(() => {
    return [
      'All States',
      ...new Set(companies.map((company) => company.state).filter(Boolean)),
    ]
  }, [companies])

  const statuses = useMemo(() => {
    return [
      'All Statuses',
      ...new Set(companies.map((company) => company.status).filter(Boolean)),
    ]
  }, [companies])

  // Search companies and apply the selected filters.
  const filteredCompanies = useMemo(() => {
    if (isLoading || loadError) return []

    const query = searchTerm.trim()
    let searchResults

    if (!query) {
      searchResults = companies
    } else {
      // Exact company-number matches should appear first.
      const exactNumberMatches = companies.filter(
        (company) =>
          company.number.toLowerCase() === query.toLowerCase()
      )

      const fuzzyMatches = fuse.search(query).map(
        (result) => result.item
      )

      const exactIds = new Set(
        exactNumberMatches.map((company) => company.id)
      )

      searchResults = [
        ...exactNumberMatches,
        ...fuzzyMatches.filter(
          (company) => !exactIds.has(company.id)
        ),
      ]
    }

    return searchResults.filter((company) => {
      const matchesState =
        selectedState === 'All States' ||
        company.state === selectedState

      const matchesStatus =
        selectedStatus === 'All Statuses' ||
        company.status === selectedStatus

      return matchesState && matchesStatus
    })
  }, [
    companies,
    searchTerm,
    selectedState,
    selectedStatus,
    fuse,
    isLoading,
    loadError,
  ])

  function handleSearch(event) {
    event.preventDefault()
    setSearchTerm(searchInput)
  }

  function handleClear() {
    setSearchInput('')
    setSearchTerm('')
    setSelectedState('All States')
    setSelectedStatus('All Statuses')
  }

  return (
    <div className="app-container">
      {/* Navigation bar */}
      <header className="navbar">
        <a className="brand" href="/" aria-label="FileSure homepage">
          <span className="brand-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 21V7l8-4 8 4v14" />
              <path d="M9 21v-6h6v6" />
              <path d="M8 10h.01M16 10h.01" />
            </svg>
          </span>
          <span>FileSure</span>
        </a>

        <span className="nav-label">Company Information Platform</span>
      </header>

      <main>
        {/* Main heading and search */}
        <section className="hero-section">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            COMPANY DIRECTORY
          </div>

          <h1>
            Find the right <span>company.</span>
          </h1>

          <p className="hero-description">
            Explore company information with a simple search.
            Find records by company name, previous name or company number.
          </p>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-input-wrapper">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>

              <input
                type="search"
                placeholder="Enter company name or company number..."
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                aria-label="Search companies"
              />
            </div>

            <button type="submit" className="search-button">
              Search companies
            </button>
          </form>

          <p className="search-hint">
            Search by current name, previous name or registration number
          </p>
        </section>

        {/* Filters and results */}
        <section className="directory-section">
          <div className="filter-header">
            <div>
              <h2>Explore companies</h2>
              <p>Refine your search using the filters below.</p>
            </div>

            <button
              type="button"
              className="clear-button"
              onClick={handleClear}
            >
              Clear filters
            </button>
          </div>

          <div className="filter-panel">
            <div className="filter-group">
              <label htmlFor="state-filter">State</label>
              <select
                id="state-filter"
                value={selectedState}
                onChange={(event) => setSelectedState(event.target.value)}
                disabled={isLoading || Boolean(loadError)}
              >
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="status-filter">Company status</label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                disabled={isLoading || Boolean(loadError)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results heading */}
          <div className="results-header">
            <div>
              <h2>Company results</h2>
              <p>
                {isLoading
                  ? 'Loading company records...'
                  : loadError
                    ? 'Company data could not be loaded.'
                    : `${filteredCompanies.length} ${
                        filteredCompanies.length === 1
                          ? 'company'
                          : 'companies'
                      } found`}
              </p>
            </div>

            <span className="results-count">
              {isLoading
                ? 'Loading...'
                : loadError
                  ? 'Unavailable'
                  : `${filteredCompanies.length} results`}
            </span>
          </div>

          {/* Loading and error states */}
          {isLoading ? (
            <div className="empty-state" role="status">
              <h3>Loading company records</h3>
              <p>Please wait while the company directory is prepared.</p>
            </div>
          ) : loadError ? (
            <div className="empty-state" role="alert">
              <h3>Unable to load company data</h3>
              <p>{loadError}</p>
            </div>
          ) : filteredCompanies.length > 0 ? (
            <div className="company-list">
              {filteredCompanies.map((company) => (
                <article className="company-card" key={company.id}>
                  <div className="company-card-header">
                    <div className="company-heading">
                      <div className="company-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="4" y="3" width="16" height="18" rx="2" />
                          <path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h6M10 21v-3h4v3" />
                        </svg>
                      </div>

                      <div>
                        <h3>{company.name}</h3>
                        <p className="company-number">
                          Company number: {company.number}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`status-badge status-${company.status
                        .toLowerCase()
                        .replaceAll(' ', '-')}`}
                    >
                      <span className="status-dot" />
                      {company.status}
                    </span>
                  </div>

                  <div className="company-details">
                    <div className="detail-item">
                      <span>STATE</span>
                      <strong>{company.state}</strong>
                    </div>

                    <div className="detail-item">
                      <span>INCORPORATED</span>
                      <strong>{company.incorporated}</strong>
                    </div>

                    <div className="detail-item">
                      <span>PAID-UP CAPITAL</span>
                      <strong>{company.capital}</strong>
                    </div>

                    <div className="detail-item">
                      <span>PREVIOUS NAME</span>
                      <strong>{company.oldName || 'Not available'}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4M8 11h6" />
                </svg>
              </div>

              <h3>No companies found</h3>
              <p>
                We couldn't find any companies matching your search.
                Try another name or adjust your filters.
              </p>

              <button
                type="button"
                className="empty-clear-button"
                onClick={handleClear}
              >
                Clear search and filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <span>© 2026 FileSure</span>
        <span>Company information, made easier.</span>
      </footer>
    </div>
  )
}

export default App
