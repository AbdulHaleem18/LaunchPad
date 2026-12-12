
import { useState, useEffect } from 'react'
import DashboardLayout from '../Layouts/DashboardLayout'
import Header from '../components/Header'

function Profile() {
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('launchpad-profile')

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: '',
          email: '',
          phone: '',
          location: '',
          degree: 'BCA',
          college: '',
          graduationYear: '2027',
          cgpa: '',
          preferredRole: 'Software Developer',
          workLocation: 'Bengaluru',
          objective: '',
          linkedin: '',
          github: '',
        }
  })

  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    localStorage.setItem('launchpad-profile', JSON.stringify(profile))
  }, [profile])

  function handleChange(event) {
    const { name, value } = event.target

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setIsEditing(false)
  }

  return (
    <DashboardLayout>
    <div className='p-3'></div>

      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">Profile</span>
        </p>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              My Profile
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your personal information and career preferences.
            </p>
          </div>

          <button
            onClick={() => setIsEditing((prev) => !prev)}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            {isEditing ? 'Cancel Editing' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Personal Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Personal Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Phone
              </label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your phone number"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Location
              </label>
              <input
                name="location"
                value={profile.location}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. Bengaluru"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Education
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Degree
              </label>
              <input
                name="degree"
                value={profile.degree}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                College
              </label>
              <input
                name="college"
                value={profile.college}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your college"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Graduation Year
              </label>
              <input
                name="graduationYear"
                value={profile.graduationYear}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                CGPA
              </label>
              <input
                name="cgpa"
                value={profile.cgpa}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. 8.3"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>
        </section>

        {/* Career Preferences */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Career Preferences
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Preferred Role
              </label>
              <select
                name="preferredRole"
                value={profile.preferredRole}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              >
                <option>Software Developer</option>
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>Full Stack Developer</option>
                <option>AI Engineer</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Preferred Location
              </label>
              <select
                name="workLocation"
                value={profile.workLocation}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              >
                <option>Bengaluru</option>
                <option>Remote</option>
                <option>Hyderabad</option>
                <option>Chennai</option>
                <option>Anywhere in India</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Career Objective
              </label>
              <textarea
                name="objective"
                value={profile.objective}
                onChange={handleChange}
                disabled={!isEditing}
                rows="4"
                placeholder="Write a short introduction about your career goals..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>
        </section>

        {/* Professional Links */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Professional Links
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                LinkedIn URL
              </label>
              <input
                name="linkedin"
                value={profile.linkedin}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="https://linkedin.com/in/..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                GitHub URL
              </label>
              <input
                name="github"
                value={profile.github}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>
        </section>

        {isEditing && (
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-8 py-3 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Save Profile
            </button>
          </div>
        )}

      </form>
    </DashboardLayout>
  )
}

export default Profile
