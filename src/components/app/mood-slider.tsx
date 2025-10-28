'use client';

import { useEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

type Mood = 'calm' | 'balanced' | 'energetic';

export default function MoodSlider() {
  const [moodValue, setMoodValue] = useState([1]);

  useEffect(() => {
    const value = moodValue[0];
    let mood: Mood = 'calm';
    if (value > 33 && value <= 66) {
      mood = 'balanced';
    } else if (value > 66) {
      mood = 'energetic';
    }
    document.body.setAttribute('data-mood', mood);
    
    // Cleanup function to remove attribute when component unmounts
    return () => {
        document.body.removeAttribute('data-mood');
    }
  }, [moodValue]);

  const getMoodLabel = (value: number): Mood => {
    if (value <= 33) return 'calm';
    if (value <= 66) return 'balanced';
    return 'energetic';
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Calm</span>
        <span>Balanced</span>
        <span>Energetic</span>
      </div>
      <Slider
        defaultValue={[1]}
        max={100}
        step={1}
        value={moodValue}
        onValueChange={setMoodValue}
        aria-label="Mood"
      />
      <div className="text-center">
        <Label className="font-medium capitalize text-foreground">{getMoodLabel(moodValue[0])}</Label>
      </div>
    </div>
  );
}
