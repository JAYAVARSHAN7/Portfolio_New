# n8n starter workflows

These files are importable starter workflows for the project ideas shown in the portfolio. They validate and shape incoming data for review; they do not connect to Zoho, AI providers, a database, email, or Google Drive.

Before activation:

1. Open the workflow in your own n8n instance and configure authentication for the Webhook node.
2. Connect only services you are authorized to use and add credentials in n8n, never in this repository.
3. Review the input fields and Code node output before using real personal or customer data.
4. Add a human approval step before generating a page, making an eligibility decision, executing a query, or publishing a dashboard.

The meeting dashboard starter never executes SQL. The OpportunityOS starter never scores or approves a person. The Flow OPS starter validates a brief and returns a review handoff; a renderer and storage destination still need to be connected.
