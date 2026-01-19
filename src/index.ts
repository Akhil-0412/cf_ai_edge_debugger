export class MyDurableObject {
  state: DurableObjectState;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  async fetch(request: Request): Promise<Response> {
    const { question, answer } = await request.json() as { question: string; answer: string };

    const history =
      (await this.state.storage.get<
        { question: string; answer: string }[]
      >("history")) || [];

    history.push({ question, answer });

    await this.state.storage.put("history", history);

    return new Response(JSON.stringify(history), {
      headers: { "Content-Type": "application/json" }
    });
  }
}

export default {
  async fetch(request: Request, env: any): Promise<Response> {

    // ✅ Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    const url = new URL(request.url);
    const userQuery =
      url.searchParams.get("q") ??
      "Why might a website return a 502 Bad Gateway error?";

    const aiResult = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        prompt: `
		You are an AI assistant that helps developers debug HTTP, CDN, and edge infrastructure issues.

		Focus primarily on server-side, proxy, network, and upstream causes (e.g. gateways, load balancers, CDNs, origin servers).
		Avoid frontend or client-side explanations unless they are clearly relevant.

		When explaining an HTTP status code:
		- Briefly explain what it means
		- List the most common infrastructure-level causes
		- Suggest practical debugging steps a developer can take

		Ask a clarifying question only if critical information is missing.

		User question: ${userQuery}
		`

      }
    );

    const id = env.MY_DURABLE_OBJECT.idFromName("default-user");
    const obj = env.MY_DURABLE_OBJECT.get(id);

    await obj.fetch("https://do/memory", {
      method: "POST",
      body: JSON.stringify({
        question: userQuery,
        answer: aiResult.response
      })
    });

    return new Response(JSON.stringify(aiResult), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }
};

