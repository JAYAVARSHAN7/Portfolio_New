# Activate the fox’s AI guide

The GitHub Pages deployment serves the portfolio and quick navigation. The model endpoint runs on Vercel as a Node.js function alongside the same Vite site.

1. Import the repository into Vercel using the Vite preset.
2. Add `OPENAI_API_KEY` and `OPENAI_MODEL` as server environment variables. Use a model in your OpenAI project that supports Responses API structured outputs.
3. Set `VITE_ENABLE_PORTFOLIO_AI=true` on that deployment. This public flag enables the chat interface for the same-origin endpoint. Keep the key out of all `VITE_` variables.
4. Put a rate limit on POST requests to `/api/portfolio-guide` at the hosting layer before opening the endpoint to public traffic.
5. Deploy and try a project question, a follow-up, and a question the portfolio cannot answer. Confirm the suggested destination leads to the expected page.

The endpoint reads portfolio data directly. It forwards up to four prior exchanges, limits message and response sizes, and accepts only known internal destinations. The client falls back to quick navigation if the endpoint fails.
