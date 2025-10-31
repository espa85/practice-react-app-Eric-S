import ProfileCard from "./ProfileCard";

export default function ProfileContainer() {
    const profiles = [
        { id: 1, name: "Alex", age: 25, bio: "A software engineer who loves hiking." },
        { id: 2, name: "Taylor", age: 30, bio: "A designer passionate about photography." },
    ];

    return (
        <div>
            <h1>User Profiles</h1>
            {profiles.map((profile) => (
                <ProfileCard key={profile.id} name={profile.name} age={profile.age} bio={profile.bio} />
            ))}
        </div>
    )

}