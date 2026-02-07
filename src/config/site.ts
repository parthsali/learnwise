export const siteConfig = {
    name: "Learnwise",
    description: "An AI-powered learning assistant built with Tambo AI.",
    version: "1.0.0",
    author: {
        name: "Parth Sali", // Assuming user name from context or defaulting
        github: "https://github.com/parthsali/learnwise",
        twitter: "https://twitter.com/parthsali",
    },
    system: {
        status: "Operational",
        security: "Secured by Tambo",
    },
    links: {
        hackathon: "https://ui-strikes-back.devpost.com/", // Hypothetical link for now
        tambo: "https://tambo.ai",
    }
};

export type SiteConfig = typeof siteConfig;
