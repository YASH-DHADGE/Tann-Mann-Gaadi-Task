import { useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

function SubmissionForm() {
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        email: ''
    })
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [toast, setToast] = useState({ show: false, type: '', message: '' })

    // Validation functions
    const validateName = (name) => {
        if (!name || name.trim() === '') {
            return 'Name is required'
        }
        return ''
    }

    const validatePhone = (phone) => {
        if (!phone) {
            return 'Phone number is required'
        }
        const phoneRegex = /^\d{10,15}$/
        if (!phoneRegex.test(phone)) {
            return 'Phone must be 10-15 digits'
        }
        return ''
    }

    const validateEmail = (email) => {
        if (!email) {
            return 'Email is required'
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email'
        }
        return ''
    }

    const validateForm = () => {
        const newErrors = {
            name: validateName(formData.name),
            phoneNumber: validatePhone(formData.phoneNumber),
            email: validateEmail(formData.email)
        }
        setErrors(newErrors)
        return !Object.values(newErrors).some(error => error !== '')
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        // Clear error on change
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const showToast = (type, message) => {
        setToast({ show: true, type, message })
        setTimeout(() => {
            setToast({ show: false, type: '', message: '' })
        }, 4000)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        try {
            const response = await fetch(`${API_BASE_URL}/api/submissions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                showToast('success', 'Submission successful! Thank you.')
                setFormData({ name: '', phoneNumber: '', email: '' })
            } else {
                const errorMessage = data.errors?.map(err => err.message).join(', ') || data.message || 'Submission failed'
                showToast('error', errorMessage)
            }
        } catch (error) {
            console.error('Submission error:', error)
            showToast('error', 'Network error. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className="submission-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={errors.name ? 'error' : ''}
                    disabled={isSubmitting}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter 10-15 digit phone number"
                    className={errors.phoneNumber ? 'error' : ''}
                    disabled={isSubmitting}
                />
                {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={errors.email ? 'error' : ''}
                    disabled={isSubmitting}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <span className="spinner"></span>
                        Submitting...
                    </>
                ) : (
                    'Submit'
                )}
            </button>

            {/* Toast notification */}
            {toast.show && (
                <div className={`toast toast-${toast.type}`}>
                    <span className="toast-icon">
                        {toast.type === 'success' ? '✓' : '✕'}
                    </span>
                    {toast.message}
                </div>
            )}
        </form>
    )
}

export default SubmissionForm
