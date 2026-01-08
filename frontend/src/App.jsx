import SubmissionForm from './components/SubmissionForm'
import './App.css'

function App() {
    return (
        <div className="app">
            <div className="background-decoration"></div>
            <main className="main-content">
                <div className="card">
                    <h1 className="heading">Good morning</h1>
                    <p className="subtitle">We'd love to hear from you. Fill out the form below.</p>
                    <SubmissionForm />
                </div>
            </main>
        </div>
    )
}

export default App
