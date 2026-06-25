import { Profile } from "../domain/Profile";
import { ProfileRepository } from "../domain/ProfileRepository";

export class ProfileRepositoryImpl implements ProfileRepository {

    async getProfileById(id: string): Promise<Profile> {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const json = await res.json();

        return {
            id: String(json.id),
            name: json.name,
            email: json.email,
            role: "User",
            bio: "This is a sample profile loaded from dummy API.",
            avatar: "https://i.pravatar.cc/150?img=12",
        };
    }

}