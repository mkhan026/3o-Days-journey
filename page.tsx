import ProfileCard from "@/Components/ProfileCard"

export default function Home() {
  const users = ["Ali", "Sara", "Ahmed"]

  return (
    <div>
      <h1>Day 11 Task</h1>
      
      {users.map((user, index) => (
        <ProfileCard key={index} name={user} />
      ))}
      
    </div>
  )
}