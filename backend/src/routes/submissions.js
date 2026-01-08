const express = require('express');
const router = express.Router();
const pool = require('../db');

// Validation helpers
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePhone = (phone) => {
    // Allow 10-15 digits only
    const phoneRegex = /^\d{10,15}$/;
    return phoneRegex.test(phone);
};

/**
 * POST /api/submissions
 * Create a new form submission
 * Body: { name, phoneNumber, email }
 */
router.post('/', async (req, res) => {
    try {
        const { name, phoneNumber, email } = req.body;
        const errors = [];

        // Validate required fields
        if (!name || typeof name !== 'string' || name.trim() === '') {
            errors.push({ field: 'name', message: 'Name is required and cannot be empty' });
        }

        if (!phoneNumber || typeof phoneNumber !== 'string') {
            errors.push({ field: 'phoneNumber', message: 'Phone number is required' });
        } else if (!validatePhone(phoneNumber)) {
            errors.push({ field: 'phoneNumber', message: 'Phone number must be 10-15 digits' });
        }

        if (!email || typeof email !== 'string') {
            errors.push({ field: 'email', message: 'Email is required' });
        } else if (!validateEmail(email)) {
            errors.push({ field: 'email', message: 'Please provide a valid email address' });
        }

        // Return validation errors if any
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors,
            });
        }

        // Insert into database
        const query = `
      INSERT INTO submissions (name, phone_number, email)
      VALUES ($1, $2, $3)
      RETURNING id, name, phone_number, email, created_at
    `;
        const values = [name.trim(), phoneNumber, email.toLowerCase().trim()];

        const result = await pool.query(query, values);
        const submission = result.rows[0];

        console.log(`📝 New submission created: ID ${submission.id}`);

        res.status(201).json({
            success: true,
            message: 'Submission created successfully',
            data: {
                id: submission.id,
                name: submission.name,
                phoneNumber: submission.phone_number,
                email: submission.email,
                createdAt: submission.created_at,
            },
        });
    } catch (error) {
        console.error('❌ Error creating submission:', error.message);

        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your submission',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
});

module.exports = router;
