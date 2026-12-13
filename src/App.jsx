import { HashRouter, Navigate, NavLink, Routes, Route, Link } from 'react-router-dom'
import { BriefcaseBusiness, LayoutList, ChartNoAxesColumn } from 'lucide-react'
import { JobsProvider } from './JobsContext'
import Applications from './pages/Applications'
import Details from './pages/Details'
import JobForm from './pages/JobForm'
import Results from './pages/Results'
import { Missing } from './components/JobInfo'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <header>
        <div className="wrap">
          <Link className="brand" to="/jobs">
            <i>
              <BriefcaseBusiness />
            </i>
            JobTrack
          </Link>
          <nav>
            <NavLink to="/jobs">
              <LayoutList />
              Applications
            </NavLink>
            <NavLink to="/results">
              <ChartNoAxesColumn />
              Results
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="wrap">
        <JobsProvider>
          <Routes>
            <Route path="/" element={<Navigate replace to="/jobs" />} />
            <Route path="/jobs" element={<Applications />} />
            <Route path="/jobs/new" element={<JobForm />} />
            <Route path="/jobs/:id" element={<Details />} />
            <Route path="/jobs/:id/edit" element={<JobForm />} />
            <Route path="/results" element={<Results />} />
            <Route path="*" element={<Missing />} />
          </Routes>
        </JobsProvider>
      </main>
    </HashRouter>
  )
}
