"use client";

import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, RotateCcw, Globe, FileText, HelpCircle, Layout } from 'lucide-react';
import { LanguageProvider, useLanguage } from '@/lib/language-context';
import { getAdminT } from '@/lib/admin-translations';
import { languages, type Language, type SiteContent, type ContentRow, type FAQItem } from '@/lib/types';
import { defaultContent } from '@/lib/content-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function AdminContent() {
  const { language, setLanguage, content, updateContent, resetToDefault, isRTL } = useLanguage();
  const t = getAdminT(language);
  const [editingLang, setEditingLang] = useState<Language>(language);
  const [localContent, setLocalContent] = useState<SiteContent>(content);
  const [saved, setSaved] = useState(false);
  const hasSyncedEditingLang = useRef(false);

  useEffect(() => {
    setLocalContent(content);
  }, [content]);

  // Sync editing language with the user's chosen language from shared LocaleProvider
  useLayoutEffect(() => {
    if (!hasSyncedEditingLang.current && languages.some((l) => l.code === language)) {
      setEditingLang(language);
      // Only mark as synced when we have a non-default language, so we don't block
      // the sync when LocaleProvider loads the real value from localStorage after first paint
      if (language !== 'en') {
        hasSyncedEditingLang.current = true;
      }
    }
  }, [language]);

  const handleSave = () => {
    updateContent(localContent);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm(t('resetConfirm'))) {
      resetToDefault();
      setLocalContent(defaultContent);
    }
  };

  const updateHeadline = (value: string) => {
    setLocalContent(prev => ({
      ...prev,
      headline: { ...prev.headline, [editingLang]: value }
    }));
  };

  const updateSubheadline = (value: string) => {
    setLocalContent(prev => ({
      ...prev,
      subheadline: { ...prev.subheadline, [editingLang]: value }
    }));
  };

  const updateMenuItem = (key: keyof SiteContent['menuItems'], value: string) => {
    setLocalContent(prev => ({
      ...prev,
      menuItems: {
        ...prev.menuItems,
        [key]: { ...prev.menuItems[key], [editingLang]: value }
      }
    }));
  };

  const updateContentRow = (rowIndex: number, side: 'left' | 'right', value: string) => {
    setLocalContent(prev => {
      const newRows = [...prev.contentRows];
      const square = side === 'left' ? 'leftSquare' : 'rightSquare';
      newRows[rowIndex] = {
        ...newRows[rowIndex],
        [square]: {
          ...newRows[rowIndex][square],
          content: { ...newRows[rowIndex][square].content, [editingLang]: value }
        }
      };
      return { ...prev, contentRows: newRows };
    });
  };

  const updateContentRowImage = (rowIndex: number, side: 'left' | 'right', imageUrl: string) => {
    setLocalContent(prev => {
      const newRows = [...prev.contentRows];
      const square = side === 'left' ? 'leftSquare' : 'rightSquare';
      newRows[rowIndex] = {
        ...newRows[rowIndex],
        [square]: {
          ...newRows[rowIndex][square],
          imageUrl
        }
      };
      return { ...prev, contentRows: newRows };
    });
  };

  const updateFAQ = (index: number, field: 'question' | 'answer', value: string) => {
    setLocalContent(prev => {
      const newFAQ = [...prev.faqItems];
      newFAQ[index] = {
        ...newFAQ[index],
        [field]: { ...newFAQ[index][field], [editingLang]: value }
      };
      return { ...prev, faqItems: newFAQ };
    });
  };

  const updateFooter = (field: 'rules' | 'rulesContent' | 'disclaimer', value: string) => {
    setLocalContent(prev => ({
      ...prev,
      footer: {
        ...prev.footer,
        [field]: { ...prev.footer[field], [editingLang]: value }
      }
    }));
  };

  return (
    <div className="min-h-screen bg-muted/30" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-foreground">{t('adminPanel')}</h1>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <Select
                  value={editingLang}
                  onValueChange={(v) => {
                    const lang = v as Language;
                    setLanguage(lang);
                    setEditingLang(lang);
                  }}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder={t('selectLanguage')} />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.nativeName} ({lang.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <Button variant="outline" onClick={handleReset} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">{t('reset')}</span>
              </Button>
              
              <Button onClick={handleSave} className="gap-2 bg-teal-600 hover:bg-teal-700 text-white">
                <Save className="h-4 w-4" />
                <span className="hidden sm:inline">{saved ? t('saved') : t('save')}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="general" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 h-auto p-2">
            <TabsTrigger value="general" className="gap-2 py-3">
              <Layout className="h-4 w-4" />
              <span>{t('general')}</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="gap-2 py-3">
              <FileText className="h-4 w-4" />
              <span>{t('content')}</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="gap-2 py-3">
              <HelpCircle className="h-4 w-4" />
              <span>{t('faq')}</span>
            </TabsTrigger>
            <TabsTrigger value="footer" className="gap-2 py-3">
              <FileText className="h-4 w-4" />
              <span>{t('footer')}</span>
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('headlines')}</CardTitle>
                <CardDescription>{t('editHeadlinesFor')} {languages.find(l => l.code === editingLang)?.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="headline">{t('mainHeadline')}</Label>
                  <Input
                    id="headline"
                    value={localContent.headline[editingLang]}
                    onChange={(e) => updateHeadline(e.target.value)}
                    dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subheadline">{t('subheadline')}</Label>
                  <Input
                    id="subheadline"
                    value={localContent.subheadline[editingLang]}
                    onChange={(e) => updateSubheadline(e.target.value)}
                    dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('menuItems')}</CardTitle>
                <CardDescription>{t('editMenuItemsFor')} {languages.find(l => l.code === editingLang)?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(localContent.menuItems).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <Label htmlFor={`menu-${key}`} className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</Label>
                      <Input
                        id={`menu-${key}`}
                        value={value[editingLang]}
                        onChange={(e) => updateMenuItem(key as keyof SiteContent['menuItems'], e.target.value)}
                        dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Rows */}
          <TabsContent value="content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('contentSquares')}</CardTitle>
                <CardDescription>{t('editContentSquaresFor')} {languages.find(l => l.code === editingLang)?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-4">
                  {localContent.contentRows.map((row, index) => (
                    <AccordionItem key={row.id} value={row.id} className="border rounded-lg px-4">
                      <AccordionTrigger className="hover:no-underline">
                        <span className="font-medium">{t('row')} {index + 1}</span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-6 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Left Square */}
                          <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                            <Label className="font-medium">{t('leftSquare')} ({row.leftSquare.type})</Label>
                            {row.leftSquare.type === 'text' ? (
                              <Textarea
                                value={row.leftSquare.content[editingLang]}
                                onChange={(e) => updateContentRow(index, 'left', e.target.value)}
                                rows={4}
                                dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                              />
                            ) : (
                              <div className="space-y-2">
                                <Input
                                  value={row.leftSquare.imageUrl || ''}
                                  onChange={(e) => updateContentRowImage(index, 'left', e.target.value)}
                                  placeholder={t('imageUrl')}
                                />
                                <p className="text-xs text-muted-foreground">{t('enterImageUrl')}</p>
                              </div>
                            )}
                          </div>

                          {/* Right Square */}
                          <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                            <Label className="font-medium">{t('rightSquare')} ({row.rightSquare.type})</Label>
                            {row.rightSquare.type === 'text' ? (
                              <Textarea
                                value={row.rightSquare.content[editingLang]}
                                onChange={(e) => updateContentRow(index, 'right', e.target.value)}
                                rows={4}
                                dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                              />
                            ) : (
                              <div className="space-y-2">
                                <Input
                                  value={row.rightSquare.imageUrl || ''}
                                  onChange={(e) => updateContentRowImage(index, 'right', e.target.value)}
                                  placeholder={t('imageUrl')}
                                />
                                <p className="text-xs text-muted-foreground">{t('enterImageUrl')}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ */}
          <TabsContent value="faq" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('faqItems')}</CardTitle>
                <CardDescription>{t('editFaqFor')} {languages.find(l => l.code === editingLang)?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-4">
                  {localContent.faqItems.map((item, index) => (
                    <AccordionItem key={item.id} value={item.id} className="border rounded-lg px-4">
                      <AccordionTrigger className="hover:no-underline">
                        <span className="font-medium text-left line-clamp-1">FAQ {index + 1}: {item.question[editingLang].substring(0, 50)}...</span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label>{t('question')}</Label>
                          <Input
                            value={item.question[editingLang]}
                            onChange={(e) => updateFAQ(index, 'question', e.target.value)}
                            dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>{t('answer')}</Label>
                          <Textarea
                            value={item.answer[editingLang]}
                            onChange={(e) => updateFAQ(index, 'answer', e.target.value)}
                            rows={4}
                            dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                          />
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Footer */}
          <TabsContent value="footer" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('footerContent')}</CardTitle>
                <CardDescription>{t('editFooterFor')} {languages.find(l => l.code === editingLang)?.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rules-title">{t('rulesLinkText')}</Label>
                  <Input
                    id="rules-title"
                    value={localContent.footer.rules[editingLang]}
                    onChange={(e) => updateFooter('rules', e.target.value)}
                    dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rules-content">{t('rulesContent')}</Label>
                  <Textarea
                    id="rules-content"
                    value={localContent.footer.rulesContent[editingLang]}
                    onChange={(e) => updateFooter('rulesContent', e.target.value)}
                    rows={4}
                    dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="disclaimer">{t('disclaimer')}</Label>
                  <Textarea
                    id="disclaimer"
                    value={localContent.footer.disclaimer[editingLang]}
                    onChange={(e) => updateFooter('disclaimer', e.target.value)}
                    rows={6}
                    dir={languages.find(l => l.code === editingLang)?.rtl ? 'rtl' : 'ltr'}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default function AdminPage() {
  return (
    <LanguageProvider>
      <AdminContent />
    </LanguageProvider>
  );
}
