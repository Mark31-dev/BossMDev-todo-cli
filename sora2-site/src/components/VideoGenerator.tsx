"use client";

import { useMemo, useState } from "react";

type GenerationState = "idle" | "pending" | "success" | "error";

const EXAMPLE_PROMPTS = [
  {
    title: "Futuristic Cityscape",
    prompt:
      "Aerial drone shot of a neon-lit futuristic city at night with flying cars and holographic billboards.",
  },
  {
    title: "Nature Documentary",
    prompt:
      "Macro shot of a butterfly emerging from its cocoon in slow motion, dew drops shimmering in the sunrise.",
  },
  {
    title: "Action Sequence",
    prompt:
      "Cinematic chase between two hover bikes weaving through a canyon, dust trails illuminated by sunset.",
  },
];

export function VideoGenerator() {
  const [prompt, setPrompt] = useState("");
  const [state, setState] = useState<GenerationState>("idle");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDisabled = state === "pending" || prompt.trim().length === 0;

  const suggestionButtons = useMemo(
    () =>
      EXAMPLE_PROMPTS.map((example) => (
        <button
          key={example.title}
          type="button"
          className="suggestion"
          onClick={() => setPrompt(example.prompt)}
        >
          <span className="suggestion-title">{example.title}</span>
          <span className="suggestion-body">{example.prompt}</span>
        </button>
      )),
    []
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("pending");
    setError(null);
    setVideoUrl(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate video");
      }

      const payload = (await response.json()) as { url?: string; error?: string };

      if (payload.error || !payload.url) {
        throw new Error(payload.error ?? "Video URL missing");
      }

      setVideoUrl(payload.url);
      setState("success");
    } catch (cause) {
      setState("error");
      setError(cause instanceof Error ? cause.message : "Unknown error");
    }
  };

  return (
    <div className="container">
      <header className="hero">
        <div className="badge">Sora 2</div>
        <h1>Create stunning videos from text</h1>
        <p>
          Sora 2 transforms your ideas into high fidelity video clips. Describe
          a scene and watch it come to life in seconds.
        </p>
      </header>

      <form className="prompt-form" onSubmit={handleSubmit}>
        <label className="prompt-label" htmlFor="prompt">
          Describe your video
        </label>
        <textarea
          id="prompt"
          name="prompt"
          placeholder="A cinematic shot of..."
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={4}
        />
        <button type="submit" disabled={isDisabled}>
          {state === "pending" ? "Generating..." : "Generate video"}
        </button>
        {state === "error" && error && <p className="error">{error}</p>}
      </form>

      <section className="suggestions">
        <h2>Need inspiration?</h2>
        <div className="suggestion-grid">{suggestionButtons}</div>
      </section>

      <section className="output">
        <h2>Your video</h2>
        {state === "idle" && <p>Describe a scene to generate a video.</p>}
        {state === "pending" && (
          <div className="status-card">
            <div className="spinner" aria-hidden />
            <p>Generating video with Sora 2...</p>
          </div>
        )}
        {state === "success" && videoUrl && (
          <div className="video-card">
            <video controls src={videoUrl} poster="/preview.jpg" />
            <a className="download" href={videoUrl} download>
              Download video
            </a>
          </div>
        )}
        {state === "error" && error && (
          <div className="status-card error-card">
            <p>Something went wrong: {error}</p>
            <p>Please try again in a moment.</p>
          </div>
        )}
      </section>

      <footer className="footer">
        <p>
          Powered by the Sora 2 diffusion engine. Results are simulated for this
          demo experience.
        </p>
      </footer>
    </div>
  );
}
