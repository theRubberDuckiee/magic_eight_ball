# Magic 8-Ball Fortune Teller

A mystical fortune teller powered by OpenAI Agents and Braintrust logging.

## Features

- Magic 8-ball responses with mystical fortune telling interpretations
- OpenAI GPT-4o-mini integration
- Braintrust logging for observability
- Beautiful boxed output formatting

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your API keys:
```
BRAINTRUST_API_KEY=your-braintrust-api-key
OPENAI_API_KEY=your-openai-api-key
```

3. Run the fortune teller:
```bash
node index.js "Your question here"
```

## Example

```bash
node index.js "Will this project succeed?"
```

The magic 8-ball will consult the mystical oracle and provide a fortune teller-style interpretation of your fate!