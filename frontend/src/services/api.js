
const API_URL = "https://smart-cv-analyzer-api.vercel.app";

export async function uploadCV(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/upload-cv`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "CV upload failed");
  }

  return response.json();
}

export async function matchJob(analysisId, jobDescription) {
  const response = await fetch(`${API_URL}/match-job`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      analysis_id: analysisId,
      job_description: jobDescription,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Job matching failed");
  }

  return response.json();
}

export async function askCareerAssistant(analysisId, question) {
  const response = await fetch(`${API_URL}/career-assistant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      analysis_id: analysisId,
      question: question,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Career Assistant request failed");
  }

  return response.json();
}
