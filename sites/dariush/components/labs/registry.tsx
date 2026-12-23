import { GlassCarousel, GlassCarouselPreview } from "./glass-carousel";
import { GlassButtons, GlassButtonsPreview } from "./glass-buttons";
import { GlassStackPicker, GlassStackPickerPreview } from "./glass-stack-picker";
import { GlassTimerButton, GlassTimerButtonPreview } from "./glass-timer-button";
import { RollerStepperDemo, RollerStepperPreview } from "./roller-stepper";
import { SoftIcons, SoftIconsPreview } from "./soft-icons";
import { CharacterFacialAnimation, CharacterFacialAnimationPreview } from "./character-facial-animation";
import { SaasMetrics3D, SaasMetrics3DPreview } from "./saas-metrics-3d";
import { SearchInput, SearchInputPreview } from "./search-input";
import { HydrationTimeline, HydrationTimelinePreview } from "./hydration-timeline";

export const labRegistry: Record<
  string,
  { Demo: React.ComponentType<any>; Preview: React.ComponentType }
> = {
  "glass-carousel": { Demo: GlassCarousel, Preview: GlassCarouselPreview },
  "glass-buttons": { Demo: GlassButtons, Preview: GlassButtonsPreview },
  "glass-stack-picker": { Demo: GlassStackPicker, Preview: GlassStackPickerPreview },
  "glass-timer-button": { Demo: GlassTimerButton, Preview: GlassTimerButtonPreview },
  "roller-stepper": { Demo: RollerStepperDemo, Preview: RollerStepperPreview },
  "soft-icons": { Demo: SoftIcons, Preview: SoftIconsPreview },
  "character-facial-animation": {
    Demo: (props) => <CharacterFacialAnimation {...props} className="!border-0 !bg-transparent" />,
    Preview: CharacterFacialAnimationPreview,
  },
  "saas-metrics-3d": { Demo: SaasMetrics3D, Preview: SaasMetrics3DPreview },
  "search-input": { Demo: SearchInput, Preview: SearchInputPreview },
  "hydration-timeline": { Demo: HydrationTimeline, Preview: HydrationTimelinePreview },
};
