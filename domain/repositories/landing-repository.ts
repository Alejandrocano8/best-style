import type { LandingContent } from "@/domain/entities/landing-content";

export interface LandingRepository {
  get(): Promise<LandingContent>;
  save(content: LandingContent): Promise<void>;
}
