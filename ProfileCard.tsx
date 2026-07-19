"use client"
type ProfileCardProps={
  name:string
}
export default function ProfileCard({ name }:ProfileCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <button onClick={() => console.log("Hello " + name)}>
        Click Me
      </button>
    </div>
  )
}