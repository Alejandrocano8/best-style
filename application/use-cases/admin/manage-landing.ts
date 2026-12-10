import type { LandingContent } from "@/domain/entities/landing-content";
import type { LandingRepository } from "@/domain/repositories/landing-repository";

export class ManageLanding {
  constructor(private readonly repository: LandingRepository) {}

  async save(content: LandingContent): Promise<void> {
    await this.repository.save(content);
  }
}
