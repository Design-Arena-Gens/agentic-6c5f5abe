'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2, Zap, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import GeneratedWebsite from '@/components/GeneratedWebsite';
import { ForgeOutput } from '@/lib/agents/forge-orchestrator';

export default function Home() {
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [generatedSite, setGeneratedSite] = useState<ForgeOutput | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const steps = [
    { label: 'Analyzing Requirements', progress: 20 },
    { label: 'Generating Architecture', progress: 40 },
    { label: 'Writing Copy & SEO', progress: 60 },
    { label: 'Creating Visuals', progress: 80 },
    { label: 'Configuring Integrations', progress: 90 },
    { label: 'Finalizing Website', progress: 100 },
  ];

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setShowPreview(false);

    try {
      // Simulate agent workflow with progress updates
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(steps[i].label);
        setProgress(steps[i].progress);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Call the Forge API
      const response = await fetch('/api/forge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput: input }),
      });

      const data = await response.json();
      setGeneratedSite(data);
      setShowPreview(true);
    } catch (error) {
      console.error('Generation error:', error);
    } finally {
      setIsGenerating(false);
      setProgress(0);
      setCurrentStep('');
    }
  };

  if (showPreview && generatedSite) {
    return (
      <div className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-4 right-4 z-50"
        >
          <Button
            onClick={() => setShowPreview(false)}
            variant="secondary"
            className="shadow-lg"
          >
            ← Back to Builder
          </Button>
        </motion.div>
        <GeneratedWebsite data={generatedSite} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles className="w-12 h-12 text-blue-600" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              NexaForge Pro
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-700 mb-4">
            AI-Powered Website Builder
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Describe your business and watch as our AI agents create a stunning, production-ready website in seconds
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 max-w-6xl mx-auto"
        >
          <Card className="border-2 border-blue-100 hover:border-blue-300 transition-colors">
            <CardHeader className="pb-3">
              <Wand2 className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle className="text-lg">Architect Agent</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Analyzes requirements and selects the perfect industry & theme combination
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-300 transition-colors">
            <CardHeader className="pb-3">
              <Sparkles className="w-8 h-8 text-purple-600 mb-2" />
              <CardTitle className="text-lg">Copywriter Agent</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Generates SEO-optimized content with meta tags and structured data
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-pink-100 hover:border-pink-300 transition-colors">
            <CardHeader className="pb-3">
              <Zap className="w-8 h-8 text-pink-600 mb-2" />
              <CardTitle className="text-lg">Visual Agent</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Creates hero images and applies advanced design effects
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-100 hover:border-orange-300 transition-colors">
            <CardHeader className="pb-3">
              <Rocket className="w-8 h-8 text-orange-600 mb-2" />
              <CardTitle className="text-lg">Integration Agent</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Auto-configures forms, payments, and booking systems
              </CardDescription>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Builder Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="shadow-2xl border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Describe Your Website</CardTitle>
              <CardDescription className="text-base">
                Tell us about your business, industry, and what you need. Our AI agents will handle the rest.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Textarea
                placeholder="Example: I need a modern website for my fitness coaching business. I offer personal training, nutrition plans, and online classes. I want a professional look with booking capabilities..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[160px] text-base"
                disabled={isGenerating}
              />

              <AnimatePresence>
                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">{currentStep}</span>
                      <span className="text-gray-500">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full" />
                      <span>AI agents are working their magic...</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                onClick={handleGenerate}
                disabled={!input.trim() || isGenerating}
                className="w-full text-lg py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 w-5 h-5" />
                    Generate My Website
                  </>
                )}
              </Button>

              <div className="text-center text-sm text-gray-500">
                <p>Powered by GPT-4o, DALL-E 3, and advanced AI agents</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Examples Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <h3 className="text-xl font-semibold text-center mb-6 text-gray-800">
            Try These Examples
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              'Modern e-commerce store for sustainable fashion',
              'Professional law firm with consultation booking',
              'Creative agency showcasing portfolio work',
            ].map((example, index) => (
              <button
                key={index}
                onClick={() => setInput(example)}
                disabled={isGenerating}
                className="p-4 text-left bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <p className="text-sm text-gray-700">{example}</p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
