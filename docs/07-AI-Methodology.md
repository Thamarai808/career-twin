# 7. AI Methodology

## Generative AI Integration
The platform uses Google Gemini to evaluate the digital twin payload.
Unlike hardcoded decision trees, the LLM takes in the student's skills, academics, and goals as context and generates custom advice.

## Prompt Engineering
We enforce JSON structured output so the frontend can easily map data into charts and lists.
The prompts strictly instruct the AI to act as an academic and career advisor, preventing hallucinations and generic responses.
