import React, { useState } from "react";

type FeedbackData = {
    name: string;
    email: string;
    rating: number;
    feedback: string;
};

const FeedbackForm: React.FC = () => {
    const [formData, setFormData] = useState<FeedbackData>({
        name: "",
        email: "",
        rating: 0,
        feedback: "",
    });

    const [submitted, setSubmitted] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    // Handle input change
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: name === "rating" ? Number(value) : value });
    };

    // Handle form submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.rating || !formData.feedback) {
            setError("Please fill out all fields.");
            return;
        }

        setError("");
        setSubmitted(true);

        // Optionally log or send feedback
        console.log("Feedback submitted:", formData);

        // Reset form
        setFormData({ name: "", email: "", rating: 0, feedback: "" });
    };

    return (
        <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
            <h2>Feedback Form</h2>

            {submitted && !error && (
                <div style={{ backgroundColor: "#e0ffe0", padding: "10px", marginBottom: "10px" }}>
                    Thank you, your feedback has been submitted!
                </div>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                    />
                </label>
                <br /><br />

                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />
                </label>
                <br /><br />

                <label>
                    Rating (1-5):
                    <input
                        type="number"
                        name="rating"
                        value={formData.rating || ""}
                        onChange={handleChange}
                        min="1"
                        max="5"
                    />
                </label>
                <br /><br />

                <label>
                    Feedback:
                    <textarea
                        name="feedback"
                        value={formData.feedback}
                        onChange={handleChange}
                        placeholder="Enter your feedback"
                    />
                </label>
                <br /><br />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default FeedbackForm;
