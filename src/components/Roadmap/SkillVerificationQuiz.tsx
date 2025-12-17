"use client";

import { useState } from "react";
import { Button } from "../ui/button";

export default function SkillVerificationQuiz({ skill }: { skill: string }) {
    const [showQuiz, setShowQuiz] = useState(false);

    // A real implementation would fetch questions and validate answers
    const handleStartQuiz = () => {
        alert(`Starting quiz for ${skill}. This is a placeholder.`);
        // Here you would navigate to a quiz page or show a modal
    };

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={handleStartQuiz}
        >
            Test: {skill}
        </Button>
    );
}
