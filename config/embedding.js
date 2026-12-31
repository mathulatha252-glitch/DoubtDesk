const ai = require("./gemini");

async function getEmbedding(text, taskType = "RETRIEVAL_DOCUMENT") {
  const result = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType: taskType,
    },
  });

  return result.embeddings[0].values;
}

module.exports = getEmbedding;