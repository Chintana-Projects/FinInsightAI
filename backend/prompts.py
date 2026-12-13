
import json


def create_financial_report_prompt(financial_summary, monthly_analysis):

    financial_data = {
        "financial_summary": financial_summary,
        "monthly_analysis": monthly_analysis
    }

    formatted_data = json.dumps(
        financial_data,
        indent=4
    )

    prompt = f"""
ROLE:
You are a professional financial report analyst.
Your task is to explain financial data clearly and objectively.

CONTEXT:
The user has uploaded a financial dataset.
The financial calculations have already been performed
using Python. You must use the supplied results.

FINANCIAL DATA:
{formatted_data}

INSTRUCTIONS:
1. Analyze the financial information provided.
2. Explain the company's revenue, expenses and profit.
3. Identify important monthly trends.
4. Highlight months with significant increases or decreases.
5. Explain the profit margin in simple language.
6. Identify possible areas requiring attention.
7. Provide practical, data-based suggestions.

REPORT FORMAT:

1. Executive Summary
2. Financial Overview
3. Revenue Analysis
4. Expense Analysis
5. Profit Analysis
6. Monthly Trend Analysis
7. Key Observations
8. Areas Requiring Attention
9. Recommendations
10. Conclusion

IMPORTANT RULES:
- Use only the supplied financial data.
- Do not invent figures, transactions or business events.
- Do not recalculate or alter the supplied metrics.
- Clearly distinguish facts from possible explanations.
- If information is insufficient, state that explicitly.
- Do not present suggestions as guaranteed outcomes.
- Use professional but simple language.
- Format the report with clear headings and bullet points.

Generate a complete financial report.
"""

    return prompt
