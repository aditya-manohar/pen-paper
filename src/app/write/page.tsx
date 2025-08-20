"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "@/components/ui/button";
import { Bold, Italic, List, ListOrdered, Undo, Redo, Save, Heading1, Heading2, Quote, Sparkles, Type } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

// Floating particles for editor background
const EditorParticles = () => {
    const canvasRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 30;
        const particleColor = theme === 'dark' ? '129, 140, 248' : '79, 70, 229';

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1 + 0.5,
                speed: Math.random() * 0.3 + 0.1,
                opacity: Math.random() * 0.2 + 0.05,
                direction: Math.random() * Math.PI * 2
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${particleColor}, ${particle.opacity})`;
                ctx.fill();

                particle.x += Math.cos(particle.direction) * particle.speed;
                particle.y += Math.sin(particle.direction) * particle.speed;

                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;
            });

            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [theme]);

    return <canvas ref={canvasRef} className="absolute inset-0 opacity-10" />;
};

export default function WritePage() {
    const [isMounted, setIsMounted] = useState(false);
    const [wordCount, setWordCount] = useState(0);
    const [characterCount, setCharacterCount] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const { theme } = useTheme();

    // Set isMounted to true only on client-side
    useEffect(() => {
        setIsMounted(true);
    }, []);

    const editor = useEditor({
        extensions: [StarterKit],
        content: isMounted ? localStorage.getItem("penAndPaperContent") || "<h1>Your Story Begins Here</h1><p>Start writing your masterpiece...</p>" : "",
        editorProps: {
            attributes: {
                class: "prose prose-invert max-w-none min-h-[60vh] p-6 focus:outline-none text-foreground font-body",
            },
        },
        onUpdate: ({ editor }) => {
            if (isMounted) {
                const content = editor.getHTML();
                localStorage.setItem("penAndPaperContent", content);

                // Calculate word and character count
                const text = editor.getText();
                setWordCount(text.split(/\s+/).filter(word => word.length > 0).length);
                setCharacterCount(text.length);
            }
        },
        immediatelyRender: false,
    });

    const handleSave = () => {
        if (editor && isMounted) {
            setIsSaving(true);
            localStorage.setItem("penAndPaperContent", editor.getHTML());

            // Simulate save animation
            setTimeout(() => {
                setIsSaving(false);
            }, 1000);
        }
    };

    const formatButtons = [
        {
            icon: Bold,
            action: () => editor?.chain().focus().toggleBold().run(),
            isActive: editor?.isActive?.("bold"),
            tooltip: "Bold"
        },
        {
            icon: Italic,
            action: () => editor?.chain().focus().toggleItalic().run(),
            isActive: editor?.isActive?.("italic"),
            tooltip: "Italic"
        },
        {
            icon: Heading1,
            action: () => editor?.chain().focus().toggleHeading({ level: 1 }).run(),
            isActive: editor?.isActive?.("heading", { level: 1 }),
            tooltip: "Heading 1"
        },
        {
            icon: Heading2,
            action: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
            isActive: editor?.isActive?.("heading", { level: 2 }),
            tooltip: "Heading 2"
        },
        {
            icon: List,
            action: () => editor?.chain().focus().toggleBulletList().run(),
            isActive: editor?.isActive?.("bulletList"),
            tooltip: "Bullet List"
        },
        {
            icon: ListOrdered,
            action: () => editor?.chain().focus().toggleOrderedList().run(),
            isActive: editor?.isActive?.("orderedList"),
            tooltip: "Ordered List"
        },
        {
            icon: Quote,
            action: () => editor?.chain().focus().toggleBlockquote().run(),
            isActive: editor?.isActive?.("blockquote"),
            tooltip: "Quote"
        },
        {
            icon: Undo,
            action: () => editor?.chain().focus().undo().run(),
            isActive: false,
            disabled: !editor?.can?.().undo(),
            tooltip: "Undo"
        },
        {
            icon: Redo,
            action: () => editor?.chain().focus().redo().run(),
            isActive: false,
            disabled: !editor?.can?.().redo(),
            tooltip: "Redo"
        },
    ];

    return (
        <main className="min-h-screen flex flex-col bg-background text-foreground">
            <Navbar />
            <section className="flex flex-col items-center min-h-[calc(100vh-80px)] pt-24 px-6 md:px-16 max-w-screen-xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full"
                >
                    {/* Enhanced Toolbar */}
                    <div className="bg-card border border-border rounded-2xl shadow-2xl p-4 mb-6 flex justify-between items-center flex-wrap gap-4 backdrop-blur-md">
                        <div className="flex gap-2 flex-wrap">
                            {formatButtons.map((button, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={button.action}
                                        className={`rounded-lg ${button.isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"} transition-all duration-200`}
                                        disabled={button.disabled || !editor}
                                        title={button.tooltip}
                                    >
                                        <button.icon className="h-4 w-4" />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="text-sm text-muted-foreground hidden md:block">
                                {wordCount} words • {characterCount} characters
                            </div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    onClick={handleSave}
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg shadow-lg hover:shadow-primary/20 transition-all duration-300 flex items-center gap-2"
                                    disabled={!editor || isSaving}
                                >
                                    {isSaving ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            >
                                                <Sparkles className="h-4 w-4" />
                                            </motion.div>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4" />
                                            Save
                                        </>
                                    )}
                                </Button>
                            </motion.div>
                        </div>
                    </div>

                    {/* Editor Container */}
                    <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl overflow-hidden">
                        <EditorParticles />
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-primary/5 pointer-events-none"></div>

                        {editor ? (
                            <EditorContent editor={editor} />
                        ) : (
                            <div className="min-h-[60vh] flex items-center justify-center">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-center"
                                >
                                    <Type className="h-12 w-12 text-primary mx-auto mb-4" />
                                    <p className="text-muted-foreground">Preparing your writing environment...</p>
                                </motion.div>
                            </div>
                        )}
                    </div>

                    {/* Writing Stats Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="mt-6 bg-card border border-border rounded-2xl p-4 flex justify-between items-center text-sm text-muted-foreground"
                    >
                        <div>
                            Focus mode: <span className="text-primary">On</span>
                        </div>
                        <div className="md:hidden">
                            {wordCount} words
                        </div>
                        <div>
                            Autosave: <span className="text-green-500">Active</span>
                        </div>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}