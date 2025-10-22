import React, { createContext, useState, ReactNode } from "react";
import { FeedbackData } from "../types";

type FeedbackContextType = {
    feedbackData: FeedbackData;
    setFeedbackData: React.Dispatch<React.SetStateAction<FeedbackData>>;
};

export const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

type Props = {
    children: ReactNode;
};

export const FeedbackProvider: React.FC<Props> = ({ children }) => {
    const [feedbackData, setFeedbackData] = useState<FeedbackData>({
        name: "",
        email: "",
        rating: 0,
        feedback: "",
    });

    return (
        <FeedbackContext.Provider value={{ feedbackData, setFeedbackData }}>
            {children}
        </FeedbackContext.Provider>
    );
};
