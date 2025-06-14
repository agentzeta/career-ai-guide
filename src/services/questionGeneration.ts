
import { useAIOrchestrator } from "@/hooks/useAIOrchestrator";

export interface Question {
  id: string;
  question: string;
  type: "radio" | "textarea" | "scale" | "certifications";
  category: string;
  options?: string[];
  placeholder?: string;
  scaleMin?: number;
  scaleMax?: number;
  scaleLabels?: { min: string; max: string };
}

export const useQuestionGeneration = () => {
  const { analyzeSkills } = useAIOrchestrator();

  const generateDetailedQuestions = async (assessmentCriteria: string[]): Promise<Question[]> => {
    try {
      const criteriaText = assessmentCriteria.length > 0 
        ? assessmentCriteria.join(', ') 
        : 'Technical skills, Leadership, Communication, Problem-solving, Strategic thinking';

      const generatedQuestions = await getGeneratedQuestions(criteriaText);
      
      // Insert certifications question at a strategic position
      const certificationsQuestion: Question = {
        id: "certifications",
        question: "What professional certifications or credentials do you currently hold?",
        type: "certifications",
        category: "Professional Credentials"
      };

      // Insert after the first few questions
      const questionsWithCerts = [
        ...generatedQuestions.slice(0, 3),
        certificationsQuestion,
        ...generatedQuestions.slice(3)
      ];

      return questionsWithCerts;
    } catch (error) {
      console.error('Error generating questions:', error);
      return getFallbackQuestions();
    }
  };

  const getGeneratedQuestions = async (criteriaText: string): Promise<Question[]> => {
    try {
      const prompt = `Generate a comprehensive, detailed assessment questionnaire for evaluating these skills and criteria: ${criteriaText}

Create 15-20 questions that thoroughly assess each area. Include:

1. Technical competency questions with specific scenarios
2. Behavioral questions that reveal working style and approach
3. Situational judgment questions with realistic workplace scenarios
4. Self-assessment questions with rating scales
5. Open-ended questions that allow detailed responses
6. Experience-based questions that probe depth of knowledge
7. Problem-solving scenarios with multiple approaches
8. Leadership and collaboration scenarios
9. Communication and presentation challenges
10. Strategic thinking and decision-making situations

For each question, specify:
- Question type: "radio" for multiple choice, "textarea" for detailed responses, "scale" for 1-10 ratings
- Category: which skill area it assesses
- For radio questions: provide 4-5 specific, realistic options
- For textarea questions: provide helpful placeholder text
- For scale questions: provide min/max labels (e.g., "Beginner" to "Expert")

Format as a JSON array with this structure:
[
  {
    "id": "unique_id",
    "question": "Detailed question text",
    "type": "radio|textarea|scale",
    "category": "skill category",
    "options": ["option1", "option2", "option3", "option4"] // for radio only
    "placeholder": "helpful guidance..." // for textarea only
    "scaleMin": 1, // for scale only
    "scaleMax": 10, // for scale only
    "scaleLabels": {"min": "Beginner", "max": "Expert"} // for scale only
  }
]

Make questions comprehensive, specific, and professionally relevant.`;

      const response = await analyzeSkills({ prompt }, 'Detailed Assessment Questions');
      
      if (response.analysis) {
        try {
          const jsonMatch = response.analysis.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            const generatedQuestions = JSON.parse(jsonMatch[0]);
            return generatedQuestions;
          } else {
            throw new Error('No JSON found in response');
          }
        } catch (parseError) {
          console.error('Error parsing generated questions:', parseError);
          return getFallbackQuestions();
        }
      } else {
        return getFallbackQuestions();
      }
    } catch (error) {
      console.error('Error generating questions:', error);
      return getFallbackQuestions();
    }
  };

  return { generateDetailedQuestions };
};

const getFallbackQuestions = (): Question[] => [
  {
    id: "experience_level",
    question: "How would you rate your overall professional experience level?",
    type: "scale",
    category: "Experience",
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: { min: "Entry Level", max: "Senior Expert" }
  },
  {
    id: "technical_challenge",
    question: "Describe the most complex technical problem you've solved. What was your approach and what did you learn?",
    type: "textarea",
    category: "Technical Skills",
    placeholder: "Detail the problem, your methodology, tools used, challenges faced, and the outcome..."
  },
  {
    id: "leadership_style",
    question: "When leading a team through a difficult project, what is your primary approach?",
    type: "radio",
    category: "Leadership",
    options: [
      "Hands-on guidance with detailed oversight and frequent check-ins",
      "Setting clear goals and deadlines while allowing autonomy in execution",
      "Collaborative decision-making with team consensus on major choices",
      "Delegating tasks based on individual strengths and providing support when needed",
      "Adapting my style based on team dynamics and project requirements"
    ]
  },
  {
    id: "communication_effectiveness",
    question: "Rate your ability to explain complex technical concepts to non-technical stakeholders",
    type: "scale",
    category: "Communication",
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: { min: "Very Difficult", max: "Very Easy" }
  },
  {
    id: "problem_solving_scenario",
    question: "You're facing a critical system outage with multiple potential causes and limited time. Walk through your problem-solving process.",
    type: "textarea",
    category: "Problem Solving",
    placeholder: "Describe your step-by-step approach, how you prioritize investigation, communicate with stakeholders, and ensure resolution..."
  },
  {
    id: "strategic_thinking",
    question: "How do you typically approach long-term planning and strategic decision-making?",
    type: "radio",
    category: "Strategic Thinking",
    options: [
      "Extensive data analysis and market research before making decisions",
      "Collaborative planning sessions with diverse stakeholder input",
      "Scenario planning with multiple contingency strategies",
      "Iterative approach with regular review and adjustment cycles",
      "Vision-driven planning with clear milestone-based execution"
    ]
  },
  {
    id: "learning_agility",
    question: "Describe a time when you had to quickly learn a new technology or skill for a project. How did you approach it?",
    type: "textarea",
    category: "Adaptability",
    placeholder: "Explain the situation, your learning strategy, resources used, timeline, and how you applied the new knowledge..."
  },
  {
    id: "collaboration_style",
    question: "Rate your comfort level with cross-functional collaboration and working with diverse teams",
    type: "scale",
    category: "Collaboration",
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: { min: "Prefer Solo Work", max: "Thrive in Teams" }
  }
];
