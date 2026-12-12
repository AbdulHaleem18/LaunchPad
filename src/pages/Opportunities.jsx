
import DashboardLayout from '../Layouts/DashboardLayout'
import Header from '../components/Header'
import { useState } from 'react'

function Opportunities() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [appliedIds, setAppliedIds] = useState([])

  const opportunities = [
    {
      id: 1,
      role: 'React Developer Intern',
      company: 'Sunhive Solutions',
      location: 'Bengaluru',
      type: 'Internship',
      stipend: '₹15,000/month',
      skills: ['React', 'JavaScript', 'CSS'],
    },
    {
      id: 2,
      role: 'Python Developer Intern',
      company: 'TechNova',
      location: 'Remote',
      type: 'Internship',
      stipend: '₹12,000/month',
      skills: ['Python', 'FastAPI', 'SQL'],
    },
    {
      id: 3,
      role: 'Frontend Developer',
      company: 'ABC Technologies',
      location: 'Bengaluru',
      type: 'Full-time',
      stipend: '₹3–5 LPA',
      skills: ['React', 'JavaScript', 'Tailwind'],
    },
  ]
  const handleApply = (opportunity) => {
  const savedApplications = JSON.parse(
    localStorage.getItem('launchpad-applications') || '[]'
  )

  const alreadyApplied = savedApplications.some(
    (application) =>
      application.role === opportunity.role &&
      application.company === opportunity.company
  )

  if (alreadyApplied) {
    setAppliedIds((prev) => [...prev, opportunity.id])
    return
  }

  const newApplication = {
    id: Date.now(),
    role: opportunity.role,
    company: opportunity.company,
    location: opportunity.location,
    status: 'Applied',
    date: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  }

  const updatedApplications = [newApplication, ...savedApplications]

  localStorage.setItem(
    'launchpad-applications',
    JSON.stringify(updatedApplications)
  )

  setAppliedIds((prev) => [...prev, opportunity.id])
}

  // Search and filter logic
  const filteredOpportunities = opportunities.filter((opportunity) => {
    const matchesSearch =
      opportunity.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opportunity.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opportunity.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType =
      selectedType === 'All' || opportunity.type === selectedType

    return matchesSearch && matchesType
  })

  return (
    <DashboardLayout>
    <div className='p-3'>

      {/* Page Heading */}
      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">Opportunities</span>
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          Explore Opportunities
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Discover internships and jobs that match your career goals.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search by role, company or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
        >
          <option value="All">All opportunities</option>
          <option value="Internship">Internships</option>
          <option value="Full-time">Full-time</option>
        </select>
      </div>

      {/* Opportunity Cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {filteredOpportunities.length > 0 ? (
          filteredOpportunities.map((opportunity) => (
            <div
              key={opportunity.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {opportunity.role}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {opportunity.company} · {opportunity.location}
                  </p>
                </div>

                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  {opportunity.type}
                </span>
              </div>

              <p className="mb-5 text-sm font-semibold text-slate-800">
                {opportunity.stipend}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {opportunity.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>

                <button
                    type="button"
                    onClick={() => handleApply(opportunity)}
                    disabled={appliedIds.includes(opportunity.id)}
                    className={`w-full rounded-xl py-3 text-sm font-semibold transition ${
                        appliedIds.includes(opportunity.id)
                        ? 'cursor-not-allowed bg-green-50 text-green-700'
                        : 'bg-violet-600 text-white hover:bg-violet-700'
                    }`}
                    >
                    {appliedIds.includes(opportunity.id)
                        ? '✓ Already Applied'
                        : 'Apply Now'}
                </button>
            </div>
          ))
        ) : (
          <div className="col-span-full rounded-2xl border border-slate-200 bg-white py-12 text-center">
            <h3 className="text-lg font-semibold text-slate-700">
              No opportunities found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or job type filter.
            </p>
          </div>
        )}
      </div>
    </div>
    </DashboardLayout>
  )
}

export default Opportunities
