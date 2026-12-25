import { BLOUSE_MASTERCLASS_META } from '../data/blouseMasterclass';
import { ProgramRegistrationForm } from './ProgramRegistrationForm';

interface BlouseRegistrationFormProps {
  onNavigate: (path: string, sectionId?: string) => void;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
}

export function BlouseRegistrationForm({ onNavigate, nameInputRef }: BlouseRegistrationFormProps) {
  return (
    <ProgramRegistrationForm
      program="2-day-blouse-masterclass"
      programTitle={BLOUSE_MASTERCLASS_META.title}
      amountInr={1999}
      priceDisplay={BLOUSE_MASTERCLASS_META.actualPrice}
      idPrefix="blouse"
      onNavigate={onNavigate}
      nameInputRef={nameInputRef}
    />
  );
}
