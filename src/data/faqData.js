// Har page ya slug ke FAQ yahan. Key = page ka path.
const common = [
    { q: "How is the price decided?", a: "It depends on your dates, number of guests and choice of hotel." },
    { q: "What if I need to cancel?", a: "Cancellation terms depend on the hotel and package. We share them before you book." },
];

const city = (name, bestTime, stay) => ({
    title: `${name} travel questions`,
    items: [
        { q: `What is the best time to visit ${name}?`, a: `${bestTime}.` },
        { q: `How many nights are enough for ${name}?`, a: `We suggest ${stay}.` },
        ...common,
    ],
});

export const faqData = {
    home: {
        title: "Frequently asked questions",
        items: [
            { q: "What does Vibe Collective help with?", a: "Holiday packages, hotel stays, weddings and events." },
            { q: "Can I customise a package?", a: "Yes. Tell us what you want to add, remove or change." },
            { q: "How do I send an enquiry?", a: "Use the Contact page and share your destination, dates and number of guests." },
            ...common,
        ],
    },
    "destinations/goa": city("Goa", "November to February", "3 to 4 nights"),
    "destinations/manali": city("Manali", "March to June, or December to February for snow", "4 to 5 nights"),
    "destinations/jaipur": city("Jaipur", "October to March", "2 to 3 nights"),
    "destinations/udaipur": city("Udaipur", "October to March", "2 to 3 nights"),
    "destinations/corbett": city("Corbett", "November to June", "2 nights"),
    // Kisi package ya hotel ke alag FAQ: "packages/goa-beach-escape": { title: "...", items: [...] }
    default: { title: "Frequently asked questions", items: common },
};

export const getFaq = (key) => faqData[key] ?? faqData.default;