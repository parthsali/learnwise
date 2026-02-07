"use server";

import { z } from "zod";

// Google-like Search MCP use case: Fetching live web results using DuckDuckGo
export async function searchGoogleAction(query: string) {
    try {
        const response = await fetch(
            `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`
        );

        if (!response.ok) {
            return { success: false, error: "Search service unavailable." };
        }

        const data = await response.json();

        // Extract relevant data
        const abstract = data.AbstractText;
        const source = data.AbstractSource;
        const url = data.AbstractURL;
        const heading = data.Heading;
        const relatedTopics = data.RelatedTopics ? data.RelatedTopics.slice(0, 3).map((topic: any) => ({
            text: topic.Text,
            url: topic.FirstURL
        })).filter((t: any) => t.text) : [];

        if (!abstract && relatedTopics.length === 0) {
            return { success: false, error: "No direct answer found. Try a more specific query." };
        }

        return {
            success: true,
            title: heading,
            content: abstract || "See related topics below.",
            source: source,
            url: url,
            related: relatedTopics
        };

    } catch (error) {
        console.error("Search MCP Error:", error);
        return { success: false, error: "External API error." };
    }
}
