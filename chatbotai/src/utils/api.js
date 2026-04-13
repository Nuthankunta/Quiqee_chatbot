import axios from "axios";

const OLLAMA_URL = "http://localhost:11434/api/generate";

export async function sendMessage({ apiKey, messages }) {
  // Convert conversation history to a single prompt
  const conversationText = messages
    .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
    .join('\n\n');

  const prompt = `${conversationText}\n\nAssistant:`;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: "llama3",
      prompt: prompt,
      stream: false,
    });

    return response.data.response;
  } catch (error) {
    if (error.response) {
      throw new Error(`Ollama API error: ${error.response.status} - ${error.response.data?.error || 'Unknown error'}`);
    } else if (error.request) {
      throw new Error('Cannot connect to Ollama. Make sure Ollama is running on localhost:11434');
    } else {
      throw new Error(`Request error: ${error.message}`);
    }
  }
}