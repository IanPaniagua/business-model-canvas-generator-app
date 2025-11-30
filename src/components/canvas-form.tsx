"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { canvasSchema, CanvasFormValues } from "@/lib/schemas";
import { QUESTIONS } from "@/lib/questions";
import { CANVAS_SECTIONS, CanvasSectionId } from "@/types/canvas";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";

export function CanvasForm() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [activeTab, setActiveTab] = useState<CanvasSectionId>(CANVAS_SECTIONS[0].id);

    const form = useForm<CanvasFormValues>({
        resolver: zodResolver(canvasSchema),
        defaultValues: {
            key_partners: "",
            key_activities: "",
            key_resources: "",
            value_propositions: "",
            customer_relationships: "",
            channels: "",
            customer_segments: "",
            cost_structure: "",
            revenue_streams: "",
        },
    });

    async function onSubmit(data: CanvasFormValues) {
        setIsGenerating(true);
        try {
            const response = await fetch("/api/generate-pdf", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to generate PDF");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "business-model-canvas.pdf";
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Failed to generate PDF. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    }

    const nextTab = () => {
        const currentIndex = CANVAS_SECTIONS.findIndex((s) => s.id === activeTab);
        if (currentIndex < CANVAS_SECTIONS.length - 1) {
            setActiveTab(CANVAS_SECTIONS[currentIndex + 1].id);
        }
    };

    const prevTab = () => {
        const currentIndex = CANVAS_SECTIONS.findIndex((s) => s.id === activeTab);
        if (currentIndex > 0) {
            setActiveTab(CANVAS_SECTIONS[currentIndex - 1].id);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Business Model Canvas Generator</CardTitle>
                    <CardDescription>
                        Fill out the sections below to generate your Business Model Canvas PDF.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-muted-foreground">
                                        Step {CANVAS_SECTIONS.findIndex((s) => s.id === activeTab) + 1} of {CANVAS_SECTIONS.length}
                                    </span>
                                    <span className="text-sm font-medium">
                                        {Math.round(((CANVAS_SECTIONS.findIndex((s) => s.id === activeTab) + 1) / CANVAS_SECTIONS.length) * 100)}%
                                    </span>
                                </div>
                                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-primary h-full transition-all duration-300 ease-in-out"
                                        style={{ width: `${((CANVAS_SECTIONS.findIndex((s) => s.id === activeTab) + 1) / CANVAS_SECTIONS.length) * 100}%` }}
                                    />
                                </div>
                            </div>

                            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as CanvasSectionId)} className="w-full">
                                <TabsList className="hidden">
                                    {CANVAS_SECTIONS.map((section) => (
                                        <TabsTrigger key={section.id} value={section.id}>{section.title}</TabsTrigger>
                                    ))}
                                </TabsList>

                                {CANVAS_SECTIONS.map((section) => (
                                    <TabsContent key={section.id} value={section.id} className="mt-0">
                                        <div className="space-y-6">
                                            <div>
                                                <h2 className="text-2xl font-bold tracking-tight">{section.title}</h2>
                                                <p className="text-muted-foreground mt-1">
                                                    Please answer the questions below to define this section of your business model.
                                                </p>
                                            </div>

                                            <div className="bg-muted/50 p-6 rounded-lg border">
                                                <h3 className="font-semibold mb-4 flex items-center gap-2">
                                                    <span className="bg-primary/10 text-primary p-1 rounded">?</span>
                                                    Guiding Questions
                                                </h3>
                                                <ul className="space-y-2 text-sm text-muted-foreground">
                                                    {QUESTIONS[section.id].questions.map((q, i) => (
                                                        <li key={i} className="flex gap-2">
                                                            <span className="select-none">•</span>
                                                            <span>{q}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <FormField
                                                control={form.control}
                                                name={section.id}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-base">Your Answer</FormLabel>
                                                        <FormControl>
                                                            <Textarea
                                                                placeholder={`Describe your ${section.title.toLowerCase()} here...`}
                                                                className="min-h-[200px] resize-y text-base"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <div className="flex justify-between pt-6 border-t">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={prevTab}
                                                    disabled={section.id === CANVAS_SECTIONS[0].id}
                                                    className="w-32"
                                                >
                                                    Previous
                                                </Button>

                                                {section.id !== CANVAS_SECTIONS[CANVAS_SECTIONS.length - 1].id ? (
                                                    <Button type="button" onClick={nextTab} className="w-32">
                                                        Next
                                                    </Button>
                                                ) : (
                                                    <Button type="submit" disabled={isGenerating} className="w-32">
                                                        {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                        Generate PDF
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </TabsContent>
                                ))}
                            </Tabs>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
