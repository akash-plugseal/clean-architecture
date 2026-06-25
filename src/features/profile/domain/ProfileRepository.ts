import { Profile } from "./Profile";

export interface ProfileRepository {
    getProfileById(id: string): Promise<Profile>;
}