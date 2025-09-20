import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const executeLLMNode = async (nodeData) => {
  try {
    const { config } = nodeData
    const { prompt, model = 'google/gemini-2.0-flash-001', temperature = 0.7 } = config

    if (!prompt) {
      throw new Error('Prompt is required for LLM node')
    }

    const response = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature,
      max_tokens: 1000,
    })

    return {
      success: true,
      output: response.choices[0].message.content,
      cost: 0.001, // Estimated cost
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error('LLM execution error:', error)
    return {
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }
  }
}

export const validateLLMConfig = (config) => {
  if (!config.prompt || config.prompt.trim() === '') {
    return { valid: false, error: 'Prompt is required' }
  }
  
  if (config.temperature && (config.temperature < 0 || config.temperature > 2)) {
    return { valid: false, error: 'Temperature must be between 0 and 2' }
  }
  
  return { valid: true }
}