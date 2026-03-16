export interface ROIInputs {
  agents: number;
  missionsPerWeek: number;
  nonFilledRate: number;
  avgSearchTime: number;
}

export interface ROIOutputs {
  moneySavedMonthly: number;
  timeSavedMonthly: number;
  missionsSavedMonthly: number;
  roiMultiple: number;
}

export function calculateROI(inputs: ROIInputs): ROIOutputs {
  const missionsPerMonth = inputs.missionsPerWeek * 4.33;
  const missionsLostPerMonth = missionsPerMonth * inputs.nonFilledRate;

  const missionsSaved = Math.round(missionsLostPerMonth * 0.6);
  const moneySaved = missionsSaved * 180;

  const timeBeforeMinutes = missionsPerMonth * inputs.avgSearchTime;
  const timeAfterMinutes = missionsPerMonth * (inputs.avgSearchTime * 0.3);
  const timeSavedHours = Math.round((timeBeforeMinutes - timeAfterMinutes) / 60);

  const roiMultiple = Math.round(moneySaved / 179);

  return {
    moneySavedMonthly: moneySaved,
    timeSavedMonthly: timeSavedHours,
    missionsSavedMonthly: missionsSaved,
    roiMultiple: Math.max(roiMultiple, 1),
  };
}
