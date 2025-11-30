import { CanvasSectionId } from "@/types/canvas";

export const QUESTIONS: Record<CanvasSectionId, { title: string; questions: string[] }> = {
    key_partners: {
        title: "Key Partners",
        questions: [
            "Who are our Key Partners?",
            "Who are our key suppliers?",
            "Which Key Resources are we acquiring from partners?",
            "Which Key Activities do partners perform?",
        ],
    },
    key_activities: {
        title: "Key Activities",
        questions: [
            "What Key Activities do our Value Propositions require?",
            "Our Distribution Channels?",
            "Customer Relationships?",
            "Revenue streams?",
        ],
    },
    value_propositions: {
        title: "Value Propositions",
        questions: [
            "What value do we deliver to the customer?",
            "Which one of our customer’s problems are we helping to solve?",
            "What bundles of products and services are we offering to each Customer Segment?",
            "Which customer needs are we satisfying?",
        ],
    },
    customer_relationships: {
        title: "Customer Relationships",
        questions: [
            "What type of relationship does each of our Customer Segments expect us to establish and maintain with them?",
            "Which ones have we established?",
            "How are they integrated with the rest of our business model?",
            "How costly are they?",
        ],
    },
    customer_segments: {
        title: "Customer Segments",
        questions: [
            "For whom are we creating value?",
            "Who are our most important customers?",
        ],
    },
    key_resources: {
        title: "Key Resources",
        questions: [
            "What Key Resources do our Value Propositions require?",
            "Our Distribution Channels?",
            "Customer Relationships Revenue Streams?",
        ],
    },
    channels: {
        title: "Channels",
        questions: [
            "Through which Channels do our Customer Segments want to be reached?",
            "How are we reaching them now?",
            "How are our Channels integrated?",
            "Which ones work best?",
            "Which ones are most cost-efficient?",
            "How are we integrating them with customer routines?",
        ],
    },
    cost_structure: {
        title: "Cost Structure",
        questions: [
            "What are the most important costs inherent in our business model?",
            "Which Key Resources are most expensive?",
            "Which Key Activities are most expensive?",
        ],
    },
    revenue_streams: {
        title: "Revenue Streams",
        questions: [
            "For what value are our customers really willing to pay?",
            "For what do they currently pay?",
            "How are they currently paying?",
            "How would they prefer to pay?",
            "How much does each Revenue Stream contribute to overall revenues?",
        ],
    },
};
