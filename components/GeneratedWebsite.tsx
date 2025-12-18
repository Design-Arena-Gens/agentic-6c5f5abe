'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Mail, Phone, MapPin } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ForgeOutput } from '@/lib/agents/forge-orchestrator';

interface GeneratedWebsiteProps {
  data: ForgeOutput;
}

export default function GeneratedWebsite({ data }: GeneratedWebsiteProps) {
  const { content, design, integrations, architecture } = data;

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Zap;
    return IconComponent;
  };

  const applyThemeStyles = () => {
    if (design.designEffects.glassmorphism) {
      return 'backdrop-blur-lg bg-white/70 dark:bg-gray-900/70';
    }
    if (design.designEffects.neumorphism) {
      return 'shadow-[inset_8px_8px_16px_#d1d9e6,inset_-8px_-8px_16px_#ffffff]';
    }
    return '';
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: design.colorPalette.background, color: design.colorPalette.text }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {design.heroImageUrl && (
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${design.heroImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/50" />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {content.hero.headline}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {content.hero.subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              size="lg"
              className="text-lg px-8 py-6"
              style={{ backgroundColor: design.colorPalette.primary }}
            >
              {content.hero.cta}
            </Button>
          </motion.div>
        </motion.div>

        {design.designEffects.gradients && (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-blue-600/20 pointer-events-none" />
        )}
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: design.colorPalette.primary }}>
              {content.about.title}
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              {content.about.content}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4" style={{ backgroundColor: design.colorPalette.background }}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ color: design.colorPalette.primary }}
          >
            Our Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.services.map((service, index) => {
              const IconComponent = getIcon(service.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className={`h-full hover:shadow-xl transition-shadow ${applyThemeStyles()}`}>
                    <CardHeader>
                      <div className="mb-4 p-3 rounded-lg w-fit" style={{ backgroundColor: `${design.colorPalette.primary}20` }}>
                        <IconComponent className="w-8 h-8" style={{ color: design.colorPalette.primary }} />
                      </div>
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ color: design.colorPalette.primary }}
          >
            What Our Clients Say
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`h-full ${applyThemeStyles()}`}>
                  <CardHeader>
                    <div className="flex mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="italic">"{testimonial.content}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {integrations.contactForm.enabled && (
        <section className="py-20 px-4" style={{ backgroundColor: design.colorPalette.background }}>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: design.colorPalette.primary }}>
                {content.contact.title}
              </h2>
              <p className="text-lg md:text-xl">
                {content.contact.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className={applyThemeStyles()}>
                <CardContent className="pt-6">
                  <form className="space-y-6">
                    {integrations.contactForm.fields.map((field, index) => (
                      <div key={index}>
                        {field.type === 'textarea' ? (
                          <Textarea
                            placeholder={field.placeholder}
                            required={field.required}
                            className="min-h-[120px]"
                          />
                        ) : (
                          <Input
                            type={field.type}
                            placeholder={field.placeholder}
                            required={field.required}
                          />
                        )}
                      </div>
                    ))}
                    <Button
                      type="submit"
                      className="w-full"
                      style={{ backgroundColor: design.colorPalette.primary }}
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-12 px-4 border-t" style={{ borderColor: design.colorPalette.primary }}>
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4" style={{ color: design.colorPalette.primary }}>
            {architecture.businessName}
          </h3>
          <p className="mb-6">{architecture.description}</p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="hover:opacity-70 transition-opacity">
              <Mail className="w-6 h-6" style={{ color: design.colorPalette.primary }} />
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              <Phone className="w-6 h-6" style={{ color: design.colorPalette.primary }} />
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              <MapPin className="w-6 h-6" style={{ color: design.colorPalette.primary }} />
            </a>
          </div>
          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} {architecture.businessName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
