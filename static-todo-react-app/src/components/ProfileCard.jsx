export default function ProfileCard({ name, age, bio }) {
    return (
        <div>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Bio: {bio}</p>
            <br />
        </div>
    );
}