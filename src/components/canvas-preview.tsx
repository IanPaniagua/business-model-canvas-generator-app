import { CanvasData, QUESTIONS } from "@/types/canvas";

interface CanvasPreviewProps {
    data: CanvasData;
}

export function CanvasPreview({ data }: CanvasPreviewProps) {
    return (
        <div className="w-[1123px] h-[794px] bg-white p-8 text-xs font-sans flex flex-col">
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Business Model Canvas</h1>
                <p className="text-gray-500">Designed for: Business Model Generation</p>
            </div>

            <div className="flex-1 border-2 border-black flex flex-col">
                {/* Top Section */}
                <div className="flex-1 flex border-b-2 border-black">
                    {/* Key Partners */}
                    <div className="w-1/5 border-r-2 border-black p-2 flex flex-col">
                        <h3 className="font-bold text-sm mb-2">{QUESTIONS.key_partners.title}</h3>
                        <div className="whitespace-pre-wrap flex-1">{data.key_partners}</div>
                    </div>

                    {/* Key Activities & Key Resources */}
                    <div className="w-1/5 flex flex-col border-r-2 border-black">
                        <div className="h-1/2 border-b-2 border-black p-2 flex flex-col">
                            <h3 className="font-bold text-sm mb-2">{QUESTIONS.key_activities.title}</h3>
                            <div className="whitespace-pre-wrap flex-1">{data.key_activities}</div>
                        </div>
                        <div className="h-1/2 p-2 flex flex-col">
                            <h3 className="font-bold text-sm mb-2">{QUESTIONS.key_resources.title}</h3>
                            <div className="whitespace-pre-wrap flex-1">{data.key_resources}</div>
                        </div>
                    </div>

                    {/* Value Propositions */}
                    <div className="w-1/5 border-r-2 border-black p-2 flex flex-col">
                        <h3 className="font-bold text-sm mb-2">{QUESTIONS.value_propositions.title}</h3>
                        <div className="whitespace-pre-wrap flex-1">{data.value_propositions}</div>
                    </div>

                    {/* Customer Relationships & Channels */}
                    <div className="w-1/5 flex flex-col border-r-2 border-black">
                        <div className="h-1/2 border-b-2 border-black p-2 flex flex-col">
                            <h3 className="font-bold text-sm mb-2">{QUESTIONS.customer_relationships.title}</h3>
                            <div className="whitespace-pre-wrap flex-1">{data.customer_relationships}</div>
                        </div>
                        <div className="h-1/2 p-2 flex flex-col">
                            <h3 className="font-bold text-sm mb-2">{QUESTIONS.channels.title}</h3>
                            <div className="whitespace-pre-wrap flex-1">{data.channels}</div>
                        </div>
                    </div>

                    {/* Customer Segments */}
                    <div className="w-1/5 p-2 flex flex-col">
                        <h3 className="font-bold text-sm mb-2">{QUESTIONS.customer_segments.title}</h3>
                        <div className="whitespace-pre-wrap flex-1">{data.customer_segments}</div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="h-1/4 flex">
                    {/* Cost Structure */}
                    <div className="w-1/2 border-r-2 border-black p-2 flex flex-col">
                        <h3 className="font-bold text-sm mb-2">{QUESTIONS.cost_structure.title}</h3>
                        <div className="whitespace-pre-wrap flex-1">{data.cost_structure}</div>
                    </div>

                    {/* Revenue Streams */}
                    <div className="w-1/2 p-2 flex flex-col">
                        <h3 className="font-bold text-sm mb-2">{QUESTIONS.revenue_streams.title}</h3>
                        <div className="whitespace-pre-wrap flex-1">{data.revenue_streams}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
