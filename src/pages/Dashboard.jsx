import { useState } from 'react'

function Dashboard() {
  const [creditsEarned, setCreditsEarned] = useState(124)
  const [courses, setCourses] = useState([
    { id: 1, name: 'Data Structures', credits: 4, grade: 'A', semester: 'Sem 3', status: 'Completed' },
    { id: 2, name: 'Operating Systems', credits: 4, grade: 'A+', semester: 'Sem 4', status: 'Completed' },
    { id: 3, name: 'Compiler Design', credits: 3, grade: '—', semester: 'Sem 6', status: 'Pending' },
    { id: 4, name: 'Machine Learning', credits: 3, grade: '—', semester: 'Sem 6', status: 'Planned' },
  ])

  function toggleStatus(id) {
    setCourses(courses.map(course => {
      if (course.id === id) {
        if (course.status === 'Pending') {
          setCreditsEarned(creditsEarned + course.credits)
          return { ...course, status: 'Completed' }
        } else if (course.status === 'Completed') {
          setCreditsEarned(creditsEarned - course.credits)
          return { ...course, status: 'Pending' }
        }
      }
      return course
    }))
  }

  return (
    <div>
      <section className="dashboard-welcome">
        <h1>Welcome back, Max</h1>
        <p>Semester 6 - B.Tech Computer Science</p>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <h2>{creditsEarned}</h2>
          <p>Credits Earned</p>
        </div>
        <div className="stat-card">
          <h2>36</h2>
          <p>Credits Remaining</p>
        </div>
        <div className="stat-card">
          <h2>8.4</h2>
          <p>Current CGPA</p>
        </div>
        <div className="stat-card">
          <h2>3</h2>
          <p>Pending Baskets</p>
        </div>
      </section>

      <section className="basket-section">
        <h2>Basket-wise Progress</h2>
        <div className="basket-item">
          <span>Core Courses</span>
          <div className="progress-track">
            <div className="progress-fill" style={{width: '88%', backgroundColor: '#1D9E75'}}></div>
          </div>
          <span>88%</span>
        </div>
        <div className="basket-item">
          <span>Electives</span>
          <div className="progress-track">
            <div className="progress-fill" style={{width: '60%', backgroundColor: '#378ADD'}}></div>
          </div>
          <span>60%</span>
        </div>
        <div className="basket-item">
          <span>Open Electives</span>
          <div className="progress-track">
            <div className="progress-fill" style={{width: '40%', backgroundColor: '#EF9F27'}}></div>
          </div>
          <span>40%</span>
        </div>
        <div className="basket-item">
          <span>Lab / Project</span>
          <div className="progress-track">
            <div className="progress-fill" style={{width: '75%', backgroundColor: '#7F77DD'}}></div>
          </div>
          <span>75%</span>
        </div>
      </section>

      <section className="recent-courses">
        <h2>Recent Courses</h2>
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Credits</th>
              <th>Grade</th>
              <th>Semester</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id} onClick={() => toggleStatus(course.id)} style={{cursor: 'pointer'}}>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>{course.grade}</td>
                <td>{course.semester}</td>
                <td style={{color: course.status === 'Completed' ? '#1D9E75' : course.status === 'Pending' ? '#BA7517' : 'inherit'}}>
                  {course.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default Dashboard