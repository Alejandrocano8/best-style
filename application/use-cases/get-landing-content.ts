import type { LandingRepository } from "@/domain/repositories/landing-repository";

export class GetLandingContent {
  constructor(private readonly repository: LandingRepository) {}

  execute() {
    return this.repository.get();
  }
}
