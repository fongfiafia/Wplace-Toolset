"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface GenerateProps {
  placeholder?: string;
  buttonText?: string;
}

export default function Generate({
  placeholder = "Enter your prompt...",
  buttonText = "Generate",
}: GenerateProps) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const imageResponse = async () => {
    try {
      setIsGenerating(true);
      toast.success("Generating...");

      const response = await fetch("/api/generate-img", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (data.code !== 0) {
        throw new Error(data.message || "Generation failed");
      }

      toast.success("Generate success");

      // Clear the input after successful generation
      setPrompt("");

      window.location.reload();
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "Generate failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description");
      return;
    }

    if (isGenerating) {
      toast.error("Please wait for the previous generation to complete");
      return;
    }

    await imageResponse();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="flex w-full gap-2 max-w-3xl mx-auto mt-0">
      <Input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-2 min-h-12"
        disabled={isGenerating}
      />
      <Button
        onClick={handleGenerate}
        disabled={!prompt.trim() || isGenerating}
        className="min-w-24 min-h-12"
      >
        {isGenerating ? "Generating..." : buttonText}
      </Button>
    </div>
  );
}
