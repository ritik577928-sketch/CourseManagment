import './App.css'
import Menubar from './components/Menubar'
import CourseCard from './components/CourseCard'

function App() {
  return (
    <>
      <Menubar />
      <main style={{ padding: '20px' }}>
        <h1>Available Courses</h1>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <CourseCard 
            title="React Basics" 
            description="Learn the fundamentals of React." 
            instructor="Jane Doe" 
          />
          <CourseCard 
            title="Advanced React" 
            description="Master hooks, context, and performance." 
            instructor="John Smith" 
          />
        </div>
      </main>
    </>
  )
}

export default App
