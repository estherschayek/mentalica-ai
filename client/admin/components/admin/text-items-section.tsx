"use client"

import { FileText, MessageSquare, Settings } from "lucide-react"
import { AboutTextsSection } from "./about-texts-section"
import { FAQTextsSection } from "./faq-texts-section"
import { ChatbotStarterTextsSection } from "./chatbot-starter-texts-section"
import { ChatDisclaimerTextsSection } from "./chat-disclaimer-texts-section"
import { GroupDisclaimerTextsSection } from "./group-disclaimer-texts-section"
import { GroupRulesTextsSection } from "./group-rules-texts-section"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/translations"

export function TextItemsSection() {
  const { t, isRTL } = useLanguage()

  const notificationItems = [
    { key: "welcomeMessage", status: "active" },
    { key: "sessionReminder", status: "active" },
    { key: "weeklyProgressReport", status: "active" },
    { key: "accountVerification", status: "draft" },
    { key: "passwordReset", status: "active" },
  ] as const

  const systemMessageItems = [
    { key: "maintenanceNotice", status: "inactive" },
    { key: "termsOfServiceUpdate", status: "active" },
    { key: "privacyPolicyNotice", status: "active" },
  ] as const

  const getStatusBadge = (status: "active" | "draft" | "inactive") => {
    switch (status) {
      case "active":
        return (
          <Badge variant="outline" className="border-primary/50 text-primary">
            {t.active}
          </Badge>
        )
      case "draft":
        return (
          <Badge variant="outline" className="border-muted-foreground text-muted-foreground">
            {t.draft}
          </Badge>
        )
      case "inactive":
        return (
          <Badge variant="outline" className="border-muted-foreground text-muted-foreground">
            {t.inactive}
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-4">
      {/* Texts for About - Level 2 (items 1-10) */}
      <AboutTextsSection startIndex={0} />
      
      {/* Texts for FAQ - Level 2 (items 11-20) */}
      <FAQTextsSection startIndex={10} />
      
      {/* Text for Chatbot Starter - Level 2 (items 21-30) */}
      <ChatbotStarterTextsSection startIndex={20} />
      
      {/* Text for Chat Disclaimer - Level 2 (items 31-40) */}
      <ChatDisclaimerTextsSection startIndex={30} />
      
      {/* Text for Group Disclaimer - Level 2 (items 41-50) */}
      <GroupDisclaimerTextsSection startIndex={40} />
      
      {/* Text for Group Rules - Level 2 (items 51-60) */}
      <GroupRulesTextsSection startIndex={50} />
      
      {/* Notification Templates - Level 2 */}
      <div className="mx-4 sm:mx-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="notifications" className="border-border rounded-lg bg-muted/30">
            <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <MessageSquare className="size-5 text-primary" />
                <span className="text-base font-medium text-foreground">{t.notificationTemplates}</span>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground ms-2">
                  {notificationItems.length}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pt-4">
              <Card className="bg-card border-border">
                <CardContent className="pt-4">
                  <div className="space-y-3">
                    {notificationItems.map((item) => (
                      <div
                        key={item.key}
                        className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        <span className={`text-sm text-foreground ${isRTL ? "text-right" : ""}`}>
                          {t[item.key]}
                        </span>
                        {getStatusBadge(item.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* System Messages - Level 2 */}
      <div className="mx-4 sm:mx-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="system-messages" className="border-border rounded-lg bg-muted/30">
            <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Settings className="size-5 text-primary" />
                <span className="text-base font-medium text-foreground">{t.systemMessages}</span>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground ms-2">
                  {systemMessageItems.length}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pt-4">
              <Card className="bg-card border-border">
                <CardContent className="pt-4">
                  <div className="space-y-3">
                    {systemMessageItems.map((item) => (
                      <div
                        key={item.key}
                        className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        <span className={`text-sm text-foreground ${isRTL ? "text-right" : ""}`}>
                          {t[item.key]}
                        </span>
                        {getStatusBadge(item.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
