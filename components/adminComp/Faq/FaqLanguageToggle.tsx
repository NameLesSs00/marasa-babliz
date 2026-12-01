"use client";

import { QuestionLocalizedField } from "@/models/question";
import { useAdminLanguageToggle } from "@/features/i18n/useAdminLanguageToggle";
import LanguageToggleButton from "@/components/adminComp/Common/LanguageToggleButton";
import CollapsibleLanguageSection from "@/components/adminComp/Common/CollapsibleLanguageSection";
import FaqLanguageSection from "./FaqLanguageSection";
import { FAQ_LANG_CONFIG } from "./FaqSidebarForm";

interface FaqLanguageToggleProps {
  text: QuestionLocalizedField;
  answer: QuestionLocalizedField;
  onTextChange: (text: QuestionLocalizedField) => void;
  onAnswerChange: (answer: QuestionLocalizedField) => void;
  onCopyEnglish: (langKey: keyof QuestionLocalizedField) => void;
}

export default function FaqLanguageToggle({
  text,
  answer,
  onTextChange,
  onAnswerChange,
  onCopyEnglish,
}: FaqLanguageToggleProps) {
  const { showAllLanguages, toggleLanguages } = useAdminLanguageToggle();

  const otherLanguages = FAQ_LANG_CONFIG.filter((lang) => !lang.enabled);

  if (otherLanguages.length === 0) return null;

  return (
    <>
      <LanguageToggleButton
        isExpanded={showAllLanguages}
        onToggle={toggleLanguages}
        hiddenLanguageCount={otherLanguages.length}
      />

      <CollapsibleLanguageSection isExpanded={showAllLanguages}>
        {otherLanguages.map((lang) => (
          <FaqLanguageSection
            key={lang.key}
            langKey={lang.key}
            label={lang.label}
            nativeLabel={lang.nativeLabel}
            isRequired={false}
            questionValue={text[lang.key]}
            answerValue={answer[lang.key]}
            onQuestionChange={(val) =>
              onTextChange({ ...text, [lang.key]: val })
            }
            onAnswerChange={(val) =>
              onAnswerChange({ ...answer, [lang.key]: val })
            }
            canCopyEnglish={true}
            onCopyEnglish={() => onCopyEnglish(lang.key)}
          />
        ))}
      </CollapsibleLanguageSection>
    </>
  );
}
