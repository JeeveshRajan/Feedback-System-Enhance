import React, { useContext } from "react";
import { FeedbackContext } from "../context/FeedbackContext";
import { useNavigate } from "react-router-dom";

const SummaryPage: React.FC = () => {
    const feedbackCtx = useContext(FeedbackContext);
    const navigate = useNavigate();

    if (!feedbackCtx) {
        return <p>Context not found</p>;
    }

    const { feedbackData } = feedbackCtx;

    return (
        <div style={{ maxWidth: "400px", margin: "auto" }}>
            <h2>Feedback Summary</h2>

            <p><b>Name:</b> {feedbackData.name}</p>
            <p><b>Email:</b> {feedbackData.email}</p>
            <p><b>Rating:</b> {feedbackData.rating}</p>
            <p><b>Feedback:</b> {feedbackData.feedback}</p>

            <button onClick={() => navigate("/")}>Edit Feedback</button>
        </div>
    );
};

export default SummaryPage;
