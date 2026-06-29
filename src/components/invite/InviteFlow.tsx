'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import type { Invitation } from '@/lib/supabase';
import Step1Hook from './Step1_Hook';
import Step2Calendar from './Step2_Calendar';
import Step3Time from './Step3_Time';
import Step4Vibe from './Step4_Vibe';
import Step5Ticket from './Step5_Ticket';

interface InviteFlowProps {
  invitation: Invitation;
}

export default function InviteFlow({ invitation }: InviteFlowProps) {
  const [step, setStep] = useState(invitation.status === 'accepted' ? 5 : 1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);

  const question = invitation.custom_question || 'Will you go on a date with me?';

  return (
    <div className="w-full max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <Step1Hook
            key="step1"
            name={invitation.name}
            customMessage={invitation.custom_message}
            question={question}
            onYes={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step2Calendar
            key="step2"
            onSelect={(date) => {
              setSelectedDate(date);
              setStep(3);
            }}
          />
        )}
        {step === 3 && (
          <Step3Time
            key="step3"
            customOptions={invitation.custom_time_options}
            onSelect={(time) => {
              setSelectedTime(time);
              setStep(4);
            }}
          />
        )}
        {step === 4 && (
          <Step4Vibe
            key="step4"
            customOptions={invitation.custom_vibe_options}
            onSelect={(vibes) => {
              setSelectedVibes(vibes);
              setStep(5);
            }}
          />
        )}
        {step === 5 && (
          <Step5Ticket
            key="step5"
            invitation={invitation}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            selectedVibes={selectedVibes}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
