"use server";

import { z } from "zod";

// Real-world MCP use case: Fetching live knowledge from Wikipedia
export async function searchWikipediaAction(query: string) {
    try {
        // 1. Search for the term to get the best matching title
        const searchRes = await fetch(
            `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=1&namespace=0&format=json`
        );
        const searchData = await searchRes.json();
        const title = searchData[1][0];

        if (!title) {
            return { success: false, error: "No Wikipedia article found." };
        }

        // 2. Fetch the summary for that title
        const summaryRes = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
        );

        if (!summaryRes.ok) {
            return { success: false, error: "Failed to fetch article summary." };
        }

        const summaryData = await summaryRes.json();

        return {
            success: true,
            title: summaryData.title,
            content: summaryData.extract,
            description: summaryData.description,
            thumbnail: summaryData.thumbnail?.source,
            url: summaryData.content_urls.desktop.page
        };

    } catch (error) {
        console.error("Wikipedia MCP Error:", error);
        return { success: false, error: "External API error." };
    }
}



