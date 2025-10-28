'use client';

import { PlantIcon } from '../icons/plant-icon';

interface LifeGardenProps {
  progress: number;
}

const GARDEN_SIZE = 9;

export default function LifeGarden({ progress }: LifeGardenProps) {
  const bloomingPlants = Math.floor((progress / 100) * GARDEN_SIZE);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4 rounded-lg">
       <p className="text-sm text-muted-foreground text-center">Your garden flourishes as you complete regenerative actions.</p>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: GARDEN_SIZE }).map((_, index) => (
          <PlantIcon
            key={index}
            isBlooming={index < bloomingPlants}
            className="w-16 h-16"
            aria-label={index < bloomingPlants ? "A blooming plant" : "A plant sprout"}
          />
        ))}
      </div>
       <div className="w-full text-center">
         <p className="text-lg font-medium text-foreground">{Math.round(progress)}% Complete</p>
         <p className="text-xs text-muted-foreground">{bloomingPlants} of {GARDEN_SIZE} plants blooming</p>
       </div>
    </div>
  );
}
