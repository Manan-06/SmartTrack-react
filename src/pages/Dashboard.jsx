import StatCard from '../components/StatCard'
import BasketBar from '../components/BasketBar'
import { useState, useEffect } from 'react'

function Dashboard() {
  const [creditsEarned, setCreditsEarned] = useState(124)
  const [courses, setCourses] = useState([
    { id: 1, name: 'Data Structures', credits: 4, grade: 'A', semester: 'Sem 3', status: 'Completed' },
    { id: 2, name: 'Operating Systems', credits: 4, grade: 'A+', semester: 'Sem 4', status: 'Completed' },
    { id: 3, name: 'Compiler Design', credits: 3, grade: '—', semester: 'Sem 6', status: 'Pending' },
    { id: 4, name: 'Machine Learning', credits: 3, grade: '—', semester: 'Sem 6', status: 'Planned' },
  ])
  useEffect(() => {
    console.log('Dashboard loaded')
  }, [])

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
      <StatCard value={creditsEarned} label="Credits Earned" />
      <StatCard value={36} label="Credits Remaining" />
      <StatCard value={8.4} label="Current CGPA" />
      <StatCard value={3} label="Pending Baskets" />
      </section>

      <section className="basket-section">
      <h2>Basket-wise Progress</h2>
      <BasketBar label="Core Courses" percentage={88} color="#1D9E75" />
      <BasketBar label="Electives" percentage={60} color="#378ADD" />
      <BasketBar label="Open Electives" percentage={40} color="#EF9F27" />
      <BasketBar label="Lab / Project" percentage={75} color="#7F77DD" />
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