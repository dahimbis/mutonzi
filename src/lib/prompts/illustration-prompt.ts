export function getIllustrationPrompt(
  visualDescription: string,
  stageNumber: number,
  totalStages: number
): string {
  const progress = Math.round((stageNumber / totalStages) * 100);

  return `Create a clean educational cartoon illustration for a construction/manufacturing story.

Stage ${stageNumber} of ${totalStages} (${progress}% complete):
${visualDescription}

Style requirements:
- Clean, friendly educational cartoon style
- Simple shapes with clear outlines
- Bright, cheerful colors (not photorealistic)
- Clear construction/manufacturing progress visible
- No text, labels, or words anywhere in the image
- No unrelated objects or clutter
- Consistent viewing angle (slight 3/4 perspective)
- White or light colored simple background
- The object being built should be the clear focal point
- Show ${progress}% completion of the final object
- Professional quality suitable for an educational app

Do not include any text, watermarks, signatures, or labels in the image.`;
}
