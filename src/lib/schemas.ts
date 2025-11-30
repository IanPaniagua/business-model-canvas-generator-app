import { z } from "zod";

export const canvasSchema = z.object({
    key_partners: z.string().min(1, "Please answer the questions for Key Partners"),
    key_activities: z.string().min(1, "Please answer the questions for Key Activities"),
    key_resources: z.string().min(1, "Please answer the questions for Key Resources"),
    value_propositions: z.string().min(1, "Please answer the questions for Value Propositions"),
    customer_relationships: z.string().min(1, "Please answer the questions for Customer Relationships"),
    channels: z.string().min(1, "Please answer the questions for Channels"),
    customer_segments: z.string().min(1, "Please answer the questions for Customer Segments"),
    cost_structure: z.string().min(1, "Please answer the questions for Cost Structure"),
    revenue_streams: z.string().min(1, "Please answer the questions for Revenue Streams"),
});

export type CanvasFormValues = z.infer<typeof canvasSchema>;
