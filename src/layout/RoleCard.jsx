function RoleCard({ number, title, tagline, tags = [], previewImage }) {
  return (
    <div className="role-card">
      <span className="role-card__number">{number}</span>
      <h2 className="role-card__title">{title}</h2>
      <p className="role-card__tagline">{tagline}</p>
      <div className="role-card__preview" aria-hidden="true">
        {previewImage && (
          <img src={previewImage} alt="" className="role-card__preview-img" />
        )}
      </div>
      <div className="role-card__foot">
        <div className="role-card__pills">
          {tags.map((tag) => (
            <span key={tag} className="pill">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoleCard;
