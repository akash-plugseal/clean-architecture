import { ProfileRepository } from "./ProfileRepository";

export class GetProfileById {
    constructor(private repo: ProfileRepository) { }

    execute(id: string) {
        return this.repo.getProfileById(id);
    }
}
