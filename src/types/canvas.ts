export interface Question {
  id: string;
  text: string;
}

export interface SectionData {
  title: string;
  questions: Question[];
  // Some sections have extra lists like "motivations", "categories", "characteristics", "types"
  // We can treat them as additional context or options if needed, 
  // but for the form, we primarily need the user to answer the main questions.
  // We will store the user's answers as a single text block or per-question answers.
  // For simplicity in the canvas view, a single text block per section is often best,
  // but the prompt asks to answer questions. 
  // Let's store answers keyed by question ID, and also allow a general summary.
}

export interface CanvasData {
  key_partners: string;
  key_activities: string;
  key_resources: string;
  value_propositions: string;
  customer_relationships: string;
  channels: string;
  customer_segments: string;
  cost_structure: string;
  revenue_streams: string;
}

export const CANVAS_SECTIONS = [
  { id: 'customer_segments', title: 'Customer Segments' },
  { id: 'value_propositions', title: 'Value Propositions' },
  { id: 'channels', title: 'Channels' },
  { id: 'customer_relationships', title: 'Customer Relationships' },
  { id: 'revenue_streams', title: 'Revenue Streams' },
  { id: 'key_activities', title: 'Key Activities' },
  { id: 'key_resources', title: 'Key Resources' },
  { id: 'key_partners', title: 'Key Partners' },
  { id: 'cost_structure', title: 'Cost Structure' },
] as const;

export type CanvasSectionId = typeof CANVAS_SECTIONS[number]['id'];
