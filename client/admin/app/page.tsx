"use client"

import { useState } from "react"
import { Database, FileText, BarChart3 } from "lucide-react"
import { AdminHeader } from "@/components/admin/admin-header"
import { OrganizationsSection } from "@/components/admin/organizations-section"
import { TherapyInstitutionsSection } from "@/components/admin/therapy-institutions-section"
import { SpecializationsSection } from "@/components/admin/specializations-section"
import { MethodologySection } from "@/components/admin/methodology-section"
import { GenderSection } from "@/components/admin/gender-section"
import { AgeGroupsSection } from "@/components/admin/age-groups-section"
import { NodeTypeSection } from "@/components/admin/node-type-section"
import { DistressTypesSection } from "@/components/admin/distress-types-section"
import { EmotionsSection } from "@/components/admin/emotions-section"
import { PsychologicalNeedsSection } from "@/components/admin/psychological-needs-section"
import { TextItemsSection } from "@/components/admin/text-items-section"
import { StatisticsSection } from "@/components/admin/statistics-section"
import { LanguageProvider, useLanguage } from "@/lib/translations"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function AdminContent() {
  const [lastUpdated] = useState(new Date())
  const { t, isRTL } = useLanguage()

  return (
    <div
      className="min-h-screen flex flex-col bg-background rtl:text-right"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <AdminHeader lastUpdated={lastUpdated} />

      <main className="container mx-auto flex-1 px-4 py-6 rtl:text-right">
        <div className="mx-auto max-w-5xl space-y-4">
          {/* Level 1 Accordion - Main Sections */}
          <Accordion type="multiple" defaultValue={["data-parameters"]} className="space-y-4">
            {/* Data Parameters Section */}
            <AccordionItem
              value="data-parameters"
              className="rounded-lg border-0 overflow-hidden shadow-sm"
            >
              <AccordionTrigger
                className={`flex w-full items-center px-6 py-4 hover:no-underline bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 data-[state=open]:rounded-b-none rounded-t-lg rtl:text-right ${isRTL ? "rtl-trigger" : ""}`}
                data-dir={isRTL ? "rtl" : undefined}
              >
                <div className={`flex min-w-0 flex-1 items-center gap-3 ${isRTL ? "flex-row-reverse justify-start" : "justify-start"}`} dir={isRTL ? "rtl" : "ltr"}>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Database className="size-5 text-white" />
                  </div>
                  <div className={isRTL ? "text-right" : "text-left"}>
                    <h2 className="text-lg font-semibold text-white">{t.dataParameters}</h2>
                    <p className="text-sm text-blue-100">
                      {t.dataParametersDesc}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="border border-t-0 border-gray-200 rounded-b-lg bg-card px-6 py-4">
                <OrganizationsSection />
                <TherapyInstitutionsSection />
                <SpecializationsSection />
                <MethodologySection />
                <GenderSection />
                <AgeGroupsSection />
                <NodeTypeSection />
                <DistressTypesSection />
                <EmotionsSection />
                <PsychologicalNeedsSection />
              </AccordionContent>
            </AccordionItem>

            {/* Text Items Section */}
            <AccordionItem
              value="text-items"
              className="rounded-lg border-0 overflow-hidden shadow-sm"
            >
              <AccordionTrigger
                className={`flex w-full items-center px-6 py-4 hover:no-underline bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 data-[state=open]:rounded-b-none rounded-t-lg rtl:text-right ${isRTL ? "rtl-trigger" : ""}`}
                data-dir={isRTL ? "rtl" : undefined}
              >
                <div className={`flex min-w-0 flex-1 items-center gap-3 ${isRTL ? "flex-row-reverse justify-start" : "justify-start"}`} dir={isRTL ? "rtl" : "ltr"}>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <FileText className="size-5 text-white" />
                  </div>
                  <div className={isRTL ? "text-right" : "text-left"}>
                    <h2 className="text-lg font-semibold text-white">{t.textItems}</h2>
                    <p className="text-sm text-emerald-100">
                      {t.textItemsDesc}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="border border-t-0 border-gray-200 rounded-b-lg bg-card px-6 py-4">
                <TextItemsSection />
              </AccordionContent>
            </AccordionItem>

            {/* Statistics Section */}
            <AccordionItem
              value="statistics"
              className="rounded-lg border-0 overflow-hidden shadow-sm"
            >
              <AccordionTrigger
                className={`flex w-full items-center px-6 py-4 hover:no-underline bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 data-[state=open]:rounded-b-none rounded-t-lg rtl:text-right ${isRTL ? "rtl-trigger" : ""}`}
                data-dir={isRTL ? "rtl" : undefined}
              >
                <div className={`flex min-w-0 flex-1 items-center gap-3 ${isRTL ? "flex-row-reverse justify-start" : "justify-start"}`} dir={isRTL ? "rtl" : "ltr"}>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <BarChart3 className="size-5 text-white" />
                  </div>
                  <div className={isRTL ? "text-right" : "text-left"}>
                    <h2 className="text-lg font-semibold text-white">{t.statistics}</h2>
                    <p className="text-sm text-amber-100">
                      {t.statisticsDesc}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="border border-t-0 border-gray-200 rounded-b-lg bg-card px-6 py-4">
                <StatisticsSection />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-4 mt-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            {t.footerText} &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function AdminPage() {
  return (
    <LanguageProvider>
      <AdminContent />
    </LanguageProvider>
  )
}
