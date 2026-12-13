
# ==================================================
# FININSIGHT AI - PROMPT ENGINEERING LAB
# ==================================================

import json


# ==================================================
# 1. AVAILABLE PROMPTING TECHNIQUES
# ==================================================

PROMPT_TECHNIQUES = {
    "zero_shot": "Zero-Shot Prompting",
    "role_based": "Role-Based Prompting",
    "few_shot": "Few-Shot Prompting",
    "contextual": "Contextual Prompting",
    "structured_output": "Structured Output Prompting"
}


# ==================================================
# 2. PROMPT GENERATOR
# ==================================================

def create_lab_prompt(
    technique,
    question,
    financial_context
):

    context = json.dumps(
        financial_context,
        indent=4,
        ensure_ascii=False,
        default=str
    )

    # --------------------------------------------------
    # ZERO-SHOT PROMPTING
    # --------------------------------------------------

    if technique == "zero_shot":

        prompt = f"""
TASK:
Answer the user's financial question using the
provided financial dataset.

FINANCIAL DATA:
{context}

QUESTION:
{question}

INSTRUCTIONS:
- Answer directly and clearly.
- Use the supplied financial figures.
- Explain the result in simple language.
- Do not invent missing information.
"""

    # --------------------------------------------------
    # ROLE-BASED PROMPTING
    # --------------------------------------------------

    elif technique == "role_based":

        prompt = f"""
ROLE:
You are an experienced financial analyst
working for FinInsight AI.

TASK:
Analyze the financial information and answer
the user's question professionally.

FINANCIAL DATA:
{context}

QUESTION:
{question}

INSTRUCTIONS:
- Explain financial concepts in simple language.
- Use accurate figures from the supplied data.
- Provide useful observations where relevant.
- Distinguish facts from possible explanations.
- Do not invent missing information.
"""

    # --------------------------------------------------
    # FEW-SHOT PROMPTING
    # --------------------------------------------------

    elif technique == "few_shot":

        prompt = f"""
ROLE:
You are a financial analysis assistant.

EXAMPLE 1:

Question:
What is net profit?

Financial Data:
Revenue = 100000
Expenses = 60000

Answer:
The net profit is 40000.
It is calculated by subtracting total expenses
from total revenue.

EXAMPLE 2:

Question:
What is profit margin?

Financial Data:
Revenue = 100000
Net Profit = 40000

Answer:
The profit margin is 40%.
This means the business earns 40 in profit
for every 100 in revenue.

TASK:
Now answer the user's question using the
same explanation style.

FINANCIAL DATA:
{context}

QUESTION:
{question}

INSTRUCTIONS:
- Follow the examples' explanation style.
- Use only the actual supplied financial data.
- Do not copy the example figures.
- Do not invent information.
"""

    # --------------------------------------------------
    # CONTEXTUAL PROMPTING
    # --------------------------------------------------

    elif technique == "contextual":

        prompt = f"""
ROLE:
You are FinInsight AI, a financial analysis assistant.

CONTEXT:
The user is analyzing a business financial dataset
containing recorded financial performance.

DATASET INFORMATION:
{context}

TASK:
Answer the user's question in relation to this
specific financial dataset.

QUESTION:
{question}

INSTRUCTIONS:
- Consider the complete financial context.
- Connect relevant financial metrics and trends.
- Explain relationships between figures where useful.
- Identify relevant monthly performance if available.
- Clearly identify unavailable information.
- Do not make unsupported assumptions.
"""

    # --------------------------------------------------
    # STRUCTURED OUTPUT PROMPTING
    # --------------------------------------------------

    elif technique == "structured_output":

        prompt = f"""
ROLE:
You are a financial analysis assistant.

FINANCIAL DATA:
{context}

QUESTION:
{question}

TASK:
Answer the question using only the supplied data.

OUTPUT FORMAT:
Return your response in exactly this JSON structure:

{{
    "answer": "Direct answer to the question",
    "key_findings": [
        "Important financial observation"
    ],
    "data_used": [
        "Financial figures used"
    ],
    "conclusion": "Short conclusion"
}}

IMPORTANT RULES:
- Return valid JSON only.
- Do not include Markdown code fences.
- Do not invent financial figures.
- Use the supplied financial data.
- If information is unavailable, state that clearly.
"""

    else:

        raise ValueError(
            "Invalid prompting technique selected."
        )

    return prompt


# ==================================================
# 3. GENERATE RESPONSE USING GEMINI
# ==================================================

def generate_lab_response(
    client,
    model,
    technique,
    question,
    financial_context
):

    if technique not in PROMPT_TECHNIQUES:

        raise ValueError(
            "Unsupported prompting technique."
        )

    if not isinstance(question, str) or not question.strip():

        raise ValueError(
            "Please enter a financial question."
        )

    if not isinstance(financial_context, dict):

        raise ValueError(
            "Financial context must be a dictionary."
        )

    prompt = create_lab_prompt(
        technique,
        question.strip(),
        financial_context
    )

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:

        raise ValueError(
            "Gemini returned an empty response."
        )

    return {
        "technique": technique,
        "technique_name": PROMPT_TECHNIQUES[technique],
        "prompt": prompt,
        "response": response.text.strip()
    }
