export default {
  async fetch(request, env) {
    const tips = [
      "Study for 25 minutes, then take a short break.",
      "Test yourself instead of only rereading.",
      "Explain the topic to a friend.",
      "Revise again after one day."
    ];
    const tip = tips[Math.floor(Math.random() * tips.length)];
    console.log("Sent tip:", tip);
    return Response.json({ app: env.APP_NAME, tip });
  }
};
