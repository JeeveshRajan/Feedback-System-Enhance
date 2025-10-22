import React, { useContext, useState } from "react";
import { FeedbackContext } from "../context/FeedbackContext";
import { useNavigate } from "react-router-dom";

const FeedbackForm: React.FC = () => {
    const feedbackCtx = useContext(FeedbackContext);
    const navigate = useNavigate();

    const [error, setError] = useState<string>("");

    if (!feedbackCtx) {
        return <p>Context not found</p>;
    }

    const { feedbackData, setFeedbackData } = feedbackCtx;

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFeedbackData({
            ...feedbackData,
            [name]: name === "rating" ? Number(value) : value,
        });
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, rating, feedback } = feedbackData;

        if (!name || !email || !rating || !feedback) {
            setError("Please fill all fields before proceeding.");
            return;
        }

        setError("");
        navigate("/summary");
    };

    return (
        <div style={{ maxWidth: "400px", margin: "auto" }}>
            <h2>Feedback Form</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleNext}>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={feedbackData.name}
                        onChange={handleChange}
                    />
                </label>
                <br /><br />

                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={feedbackData.email}
                        onChange={handleChange}
                    />
                </label>
                <br /><br />

                <label>
                    Rating (1–5):
                    <input
                        type="number"
                        name="rating"
                        value={feedbackData.rating || ""}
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
                        value={feedbackData.feedback}
                        onChange={handleChange}
                    />
                </label>
                <br /><br />

                <button type="submit">Next</button>
            </form>
        </div>
    );
};

export default FeedbackForm;
