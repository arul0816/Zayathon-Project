export async function sendToAI(message) {
  console.log("🌐 API call started");

  const res = await fetch("http://localhost:5000/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  console.log("🌐 API response status:", res.status);

  if (!res.ok) {
    throw new Error("Backend API failed");
  }

  const data = await res.json();
  return data.reply;
}
