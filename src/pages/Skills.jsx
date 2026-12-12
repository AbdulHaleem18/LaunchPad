
import { useState, useEffect } from 'react'
import DashboardLayout from '../Layouts/DashboardLayout'
import Header from '../components/Header'

function Skills() {
  const [skills, setSkills] = useState(() => {
    const savedSkills = localStorage.getItem('launchpad-skills')
    return savedSkills ? JSON.parse(savedSkills) : []
  })

  const [skillName, setSkillName] = useState('')
  const [category, setCategory] = useState('Frontend')
  const [level, setLevel] = useState('Beginner')

  useEffect(() => {
    localStorage.setItem('launchpad-skills', JSON.stringify(skills))
  }, [skills])

  function handleAddSkill(event) {
    event.preventDefault()

    if (!skillName.trim()) return

    const newSkill = {
      id: Date.now(),
      name: skillName.trim(),
      category,
      level,
    }

    setSkills((prev) => [newSkill, ...prev])
    setSkillName('')
  }

  function handleDeleteSkill(id) {
    setSkills((prev) => prev.filter((skill) => skill.id !== id))
  }

  const levelStyles = {
    Beginner: 'bg-amber-50 text-amber-700',
    Intermediate: 'bg-blue-50 text-blue-700',
    Advanced: 'bg-emerald-50 text-emerald-700',
  }

  const levelProgress = {
    Beginner: 33,
    Intermediate: 66,
    Advanced: 100,
  }

  return (
    <DashboardLayout>
    <div className='p-3'>

      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">My Skills</span>
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          My Skills
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Build your skill profile and track your technical growth.
        </p>
      </div>

      {/* Skill Statistics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Skills</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {skills.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Advanced Skills</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {skills.filter((skill) => skill.level === 'Advanced').length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Categories</p>
          <h2 className="mt-2 text-3xl font-bold text-violet-600">
            {new Set(skills.map((skill) => skill.category)).size}
          </h2>
        </div>
      </div>

      {/* Add Skill Form */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-slate-900">
          Add a New Skill
        </h2>

        <form onSubmit={handleAddSkill} className="flex flex-col gap-3">
          <input
            type="text"
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            placeholder="e.g. React, Python, MySQL..."
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option>Frontend</option>
              <option>Backend</option>
              <option>Database</option>
              <option>Programming Language</option>
              <option>Tools</option>
              <option>Other</option>
            </select>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            + Add Skill
          </button>
        </form>
      </div>

      {/* Skills List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Your Skills
          </h2>

          <span className="text-sm text-slate-500">
            {skills.length} skills
          </span>
        </div>

        {skills.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-xl border border-slate-100 p-4 transition hover:border-violet-200"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {skill.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {skill.category}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteSkill(skill.id)}
                    className="rounded-lg px-2 py-1 text-xs text-red-500 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>

                <div className="mb-2 flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${levelStyles[skill.level]}`}>
                    {skill.level}
                  </span>

                  <span className="text-xs text-slate-400">
                    {levelProgress[skill.level]}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-violet-500"
                    style={{ width: `${levelProgress[skill.level]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <h3 className="text-lg font-semibold text-slate-700">
              No skills added yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Add your first skill to start building your profile.
            </p>
          </div>
        )}
      </div>
    </div>
    </DashboardLayout>
  )
}

export default Skills
