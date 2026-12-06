"use client";

import { useState, useMemo } from "react";
import { LuCompass, LuShell } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useFaqList } from "@/features/faq/useFaq";
import { QuestionItem } from "@/models/question";
import { useDebouncedValue } from "@/shared/utils/useDebouncedValue";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import FaqHero from "./FaqHero";
import FaqAccordion from "./FaqAccordion";
import FaqSupportCard from "./FaqSupportCard";
import { LoadingState, ErrorState, EmptyState } from "./FaqStates";

export default function PublicFaqPage() {
  const { locale, dictionary: dict } = useLocale();
  const apiLang = localeToBackendLanguage(locale).toLowerCase();

  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, 400);

  const { data, isLoading, isError } = useFaqList(
    { PageNumber: 1, PageSize: 50 },
    apiLang
  );

  const rawQuestions: QuestionItem[] = data?.data ?? [];

  const validQuestions = useMemo(() => {
    return rawQuestions.filter(
      (q) => Boolean(q.text && q.text.trim() && q.answer && q.answer.trim())
    );
  }, [rawQuestions]);

  const filteredQuestions = useMemo(() => {
    if (!debouncedQuery.trim()) return validQuestions;

    const query = debouncedQuery.toLowerCase();
    return validQuestions.filter(
      (q) =>
        q.text.toLowerCase().includes(query) ||
        q.answer.toLowerCase().includes(query)
    );
  }, [debouncedQuery, validQuestions]);

  return (
    <div className="min-h-screen w-full bg-[#f1fafb]">
      <FaqHero
        dict={dict.faq.hero}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <section className="relative w-full overflow-hidden py-14 sm:py-20">
        {/* Offset Corner Background Icons */}
        <LuCompass
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none absolute top-6 -right-4 z-0 h-28 w-28 rotate-12 select-none text-[#087ea5]/12 sm:top-10 sm:right-10 sm:h-36 sm:w-36"
        />
        <LuShell
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-40 w-40 -rotate-12 select-none text-[#1692a4]/14 sm:bottom-4 sm:left-6 sm:h-52 sm:w-52"
        />

        <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          {isLoading && <LoadingState count={6} />}

          {isError && !isLoading && <ErrorState dict={dict.faq.content} />}

          {!isLoading && !isError && validQuestions.length === 0 && (
            <EmptyState dict={dict.faq.content} locale={locale} />
          )}

          {!isLoading && !isError && validQuestions.length > 0 && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#087ea5]">
                  <span>
                    {filteredQuestions.length}{" "}
                    {filteredQuestions.length === 1 ? "Question" : "Questions"}
                  </span>
                </div>
                <FaqAccordion
                  questions={filteredQuestions}
                  dict={dict.faq.content}
                  hasSearchQuery={Boolean(debouncedQuery.trim())}
                />
              </div>

              <div className="lg:sticky lg:top-28">
                <FaqSupportCard dict={dict.faq.support} locale={locale} />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
