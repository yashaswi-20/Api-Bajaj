
// controllers/bfhlController.js

const { isPrime, getGCD, getLCM, getFibonacci } = require('../utils/math');
const { getGeminiResponse } = require('../utils/gemini');


const OFFICIAL_EMAIL = process.env.CHITKARA_EMAIL;

const handleBFHL = async (req, res) => {
    try {
        const { prime, lcm, hcf, AI } = req.body;
        const response = {
            is_success: true,
            official_email: OFFICIAL_EMAIL
        };

        // Input Validation
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                error: "Invalid Request: Empty body"
            });
        }

        // Check for recognized keys
        const validKeys = ['prime', 'lcm', 'hcf', 'AI', 'fibonacci'];
        const hasValidKey = Object.keys(req.body).some(key => validKeys.includes(key));

        if (!hasValidKey) {
            console.log("No valid key found in request body:", req.body);

            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                error: "Invalid Request: No supported operation found (prime, lcm, hcf, AI, fibonacci)"
            });
        }

        // Handle Fibonacci
        if (req.body.fibonacci !== undefined) {
            const n = req.body.fibonacci;
            if (typeof n !== 'number' || !Number.isInteger(n)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid Input: 'fibonacci' must be an integer"
                });
            }
            const result = getFibonacci(n);
            response.data = result;
        }

        // Handle Prime numbers
        if (prime) {
            if (!Array.isArray(prime)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid Input: 'prime' must be an array"
                });
            }
            const primes = prime.filter(num => typeof num === 'number' && isPrime(num));
            response.data = primes;
        }

        // Handle LCM
        if (lcm) {
            if (!Array.isArray(lcm)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid Input: 'lcm' must be an array"
                });
            }
            const result = getLCM(lcm);
            response.data = result;
        }

        // Handle HCF
        if (hcf) {
            if (!Array.isArray(hcf)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid Input: 'hcf' must be an array"
                });
            }
            // Calculate GCD of array
            if (hcf.length === 0) response.data = 0;
            else {
                let result = hcf[0];
                for (let i = 1; i < hcf.length; i++) {
                    result = getGCD(result, hcf[i]);
                }
                response.data = result;
            }
        }

        if (AI) {
            if (typeof AI !== 'string') {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid Input: 'AI' must be a string query"
                });
            }
            const aiResponse = await getGeminiResponse(AI);

            if (aiResponse.includes("Error") || aiResponse.includes("unavailable")) {
                return res.status(502).json({ // 502 Bad Gateway or 500 Internal Server Error
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    data: aiResponse,
                    error: "AI Service Error"
                });
            }
            response.data = aiResponse;
        }

        res.json(response);

    } catch (error) {
        console.error("Error in BFHL controller:", error);
        res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "Internal Server Error"
        });
    }
};

module.exports = { handleBFHL };
