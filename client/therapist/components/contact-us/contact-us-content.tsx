"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Send, Mail, CheckCircle } from "lucide-react";
import { SpeechInput } from "@/components/ui/speech-input";

interface ContactUsContentProps {
  translations: {
    contactUs: string;
    contactSubtitle: string;
    contactEmail: string;
    contactEmailPlaceholder: string;
    contactMessage: string;
    contactMessagePlaceholder: string;
    contactSend: string;
    contactSending: string;
    contactSuccess: string;
    contactSuccessDesc: string;
    // Speech Input translations
    startRecording: string;
    stopRecording: string;
    send: string;
    cancel: string;
    listening: string;
    speechNotSupported: string;
  };
  locale?: string;
}

export function ContactUsContent({ translations: t, locale = "en" }: ContactUsContentProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setIsSending(true);
    // Simulate sending
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSending(false);
    setIsSent(true);

    // Reset after showing success
    setTimeout(() => {
      setEmail("");
      setMessage("");
      setIsSent(false);
    }, 3000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <Card className="border-border bg-card">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Mail className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-card-foreground">
            {t.contactUs}
          </CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            {t.contactSubtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {isSent ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {t.contactSuccess}
              </h3>
              <p className="text-muted-foreground">
                {t.contactSuccessDesc}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-card-foreground font-medium">
                  {t.contactEmail}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contactEmailPlaceholder}
                  required
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message" className="text-card-foreground font-medium">
                    {t.contactMessage}
                  </Label>
                  <SpeechInput
                    currentValue={message}
                    onTranscript={setMessage}
                    locale={locale}
                    translations={{
                      startRecording: t.startRecording,
                      stopRecording: t.stopRecording,
                      send: t.send,
                      cancel: t.cancel,
                      listening: t.listening,
                      speechNotSupported: t.speechNotSupported,
                    }}
                  />
                </div>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactMessagePlaceholder}
                  required
                  rows={6}
                  className="bg-background border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSending || !email.trim() || !message.trim()}
                className="w-full"
              >
                {isSending ? (
                  <>
                    <span className="animate-spin mr-2">
                      <Send className="h-4 w-4" />
                    </span>
                    {t.contactSending}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    {t.contactSend}
                  </>
                )}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
