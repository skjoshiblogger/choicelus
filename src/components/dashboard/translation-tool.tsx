"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Loader2, Languages } from 'lucide-react';
import { translateTaskAssignment, type TranslateTaskAssignmentOutput } from '@/ai/flows/translate-task-assignments';
import { useToast } from '@/hooks/use-toast';

const languages = [
    { value: 'Spanish', label: 'Spanish' },
    { value: 'French', label: 'French' },
    { value: 'German', label: 'German' },
    { value: 'Japanese', label: 'Japanese' },
    { value: 'Chinese (Simplified)', label: 'Chinese (Simplified)' },
    { value: 'Russian', label: 'Russian' },
];

export function TranslationTool() {
    const [text, setText] = useState('');
    const [targetLanguage, setTargetLanguage] = useState('');
    const [translation, setTranslation] = useState<TranslateTaskAssignmentOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleTranslate = async () => {
        if (!text || !targetLanguage) {
            toast({
                title: "Missing Information",
                description: "Please provide text to translate and select a target language.",
                variant: "destructive",
            });
            return;
        }

        setIsLoading(true);
        setTranslation(null);

        try {
            const result = await translateTaskAssignment({ text, targetLanguage });
            setTranslation(result);
        } catch (error) {
            console.error("Translation failed:", error);
            toast({
                title: "Translation Error",
                description: "Could not translate the text. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Languages className="h-6 w-6" />
                    <CardTitle>AI Translation Tool</CardTitle>
                </div>
                <CardDescription>Translate task assignments and communications for your team.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Textarea
                        placeholder="Enter text to translate..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="min-h-[120px]"
                    />
                    <div className="p-4 bg-muted rounded-md min-h-[120px]">
                        {isLoading ? (
                            <div className="flex items-center justify-center h-full">
                                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                            </div>
                        ) : (
                            <p className="text-sm">{translation?.translatedText || "Translation will appear here."}</p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Select onValueChange={setTargetLanguage}>
                        <SelectTrigger className="w-full md:w-[200px]">
                            <SelectValue placeholder="Select Language" />
                        </SelectTrigger>
                        <SelectContent>
                            {languages.map((lang) => (
                                <SelectItem key={lang.value} value={lang.value}>
                                    {lang.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Button onClick={handleTranslate} disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Translating...
                            </>
                        ) : (
                            "Translate"
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
