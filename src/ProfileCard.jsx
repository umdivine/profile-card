function ProfileCard({ picture, name, age }) {
  return (
    <div className="profile-card">
      <img src={picture} alt={name} />
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default ProfileCard;