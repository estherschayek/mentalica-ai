"use client"

import { Activity, BarChart3, TrendingUp, Users, UserCog, Info } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/translations"

export function StatisticsSection() {
  const { t, isRTL, language } = useLanguage()

  const formatNumber = (value: number | string) => {
    if (typeof value === "string") return value
    return value.toLocaleString(language === "he" ? "he-IL" : "en-US")
  }

  return (
    <div className="space-y-4">
      {/* Therapists Statistics - Level 2 */}
      <div className="mx-4 sm:mx-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="therapists-stats" className="border-border rounded-lg bg-muted/30">
            <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <UserCog className="size-5 text-primary" />
                <span className="text-base font-medium">{t.therapistsStatistics}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pt-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.totalTherapists}
                    </CardTitle>
                    <UserCog className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(342)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +8.2% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.activeTherapists}
                    </CardTitle>
                    <Activity className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(287)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +5.4% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.newTherapistsThisMonth}
                    </CardTitle>
                    <TrendingUp className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(24)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +12.1% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.averageSessionsPerTherapist}
                    </CardTitle>
                    <BarChart3 className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">18.5</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +3.2% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.therapistRetentionRate}
                    </CardTitle>
                    <Activity className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">94.2%</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +1.8% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Users Statistics - Level 2 */}
      <div className="mx-4 sm:mx-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="users-stats" className="border-border rounded-lg bg-muted/30">
            <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Users className="size-5 text-primary" />
                <span className="text-base font-medium">{t.usersStatistics}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pt-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.totalUsers}
                    </CardTitle>
                    <Users className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(2847)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +12.5% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.activeSessions}
                    </CardTitle>
                    <Activity className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(1234)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +8.2% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.newUsersThisMonth}
                    </CardTitle>
                    <TrendingUp className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">{formatNumber(156)}</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +15.3% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.userRetentionRate}
                    </CardTitle>
                    <BarChart3 className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">87.4%</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +2.1% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.averageSessionDuration}
                    </CardTitle>
                    <Activity className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">42 min</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +4.5% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <CardTitle className={`text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.weeklyGrowth}
                    </CardTitle>
                    <TrendingUp className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent className={isRTL ? "text-right" : ""}>
                    <div className="text-2xl font-bold text-foreground">23.6%</div>
                    <p className={`text-xs text-primary flex items-center gap-1 mt-1 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                      <TrendingUp className="size-3" />
                      +5.4% {t.fromLastMonth}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* User Activity Overview */}
              <Card className="bg-card border-border mt-4">
                <CardHeader>
                  <CardTitle className={`text-lg text-foreground ${isRTL ? "text-right" : ""}`}>
                    {t.userActivityOverview}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-sm text-muted-foreground">{t.dailyActiveUsers}</span>
                      <span className="font-medium text-foreground">{formatNumber(892)}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary">
                      <div className={`h-2 w-3/4 rounded-full bg-primary ${isRTL ? "mr-auto ml-0" : ""}`} />
                    </div>
                    <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-sm text-muted-foreground">{t.weeklyActiveUsers}</span>
                      <span className="font-medium text-foreground">{formatNumber(1847)}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary">
                      <div className={`h-2 w-[85%] rounded-full bg-primary ${isRTL ? "mr-auto ml-0" : ""}`} />
                    </div>
                    <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className="text-sm text-muted-foreground">{t.monthlyActiveUsers}</span>
                      <span className="font-medium text-foreground">{formatNumber(2634)}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary">
                      <div className={`h-2 w-[92%] rounded-full bg-primary ${isRTL ? "mr-auto ml-0" : ""}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* General Info - Level 2 */}
      <div className="mx-4 sm:mx-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="general-info" className="border-border rounded-lg bg-muted/30">
            <AccordionTrigger className={`px-4 hover:no-underline hover:bg-secondary/50 rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}>
              <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                <Info className="size-5 text-primary" />
                <span className="text-base font-medium">{t.generalInfo}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pt-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className={`text-lg text-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.platformHealth}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className="size-3 rounded-full bg-primary animate-pulse" />
                          <span className="text-sm text-foreground">{t.apiStatus}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">{t.operational}</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className="size-3 rounded-full bg-primary animate-pulse" />
                          <span className="text-sm text-foreground">{t.database}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">{t.healthy}</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className="size-3 rounded-full bg-primary animate-pulse" />
                          <span className="text-sm text-foreground">{t.responseTime}</span>
                        </div>
                        <span className="text-sm font-medium text-foreground">124ms</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className="size-3 rounded-full bg-primary animate-pulse" />
                          <span className="text-sm text-foreground">{t.uptime}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">99.98%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className={`text-lg text-foreground ${isRTL ? "text-right" : ""}`}>
                      {t.organizations}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-sm text-foreground">{t.systemVersion}</span>
                        <span className="text-sm font-medium text-foreground">v2.4.1</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-sm text-foreground">{t.lastBackup}</span>
                        <span className="text-sm font-medium text-foreground">2 hours ago</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-sm text-foreground">{t.storageUsed}</span>
                        <span className="text-sm font-medium text-foreground">42.3 GB / 100 GB</span>
                      </div>
                      <div className={`flex items-center justify-between rounded-lg bg-secondary/50 p-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-sm text-foreground">{t.organizations}</span>
                        <span className="text-sm font-medium text-foreground">{formatNumber(156)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
