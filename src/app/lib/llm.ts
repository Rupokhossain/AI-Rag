import config from "../config"
import {ChatOpenAI} from "@langchain/openai"

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

// fallback model set up
const fallbackChatModels = (config.openrouter_fallback_chat_models ?? "").split(",").map((model) => model.trim()).filter(Boolean)


const openRouterChatModel = new ChatOpenAI({
    model: config.openrouter_chat_model,
    apiKey: config.openrouter_api_key,
    temperature: 0.2,

    modelKwargs: {
        models: [config.openrouter_chat_model, ...fallbackChatModels]
    },

    configuration: {
        baseURL: OPENROUTER_BASE_URL,
        defaultHeaders: {
            "HTTP-Referer": config.frontend_url ?? "http://localhost:3000",
            "X-Title": "PH Healthcare"
        }
    }
})