// Definimos a "forma" dos dados que este componente espera receber.
// Isso é graças ao TypeScript e nos ajuda a evitar erros.
interface ProfileCardProps {
    key: number;
    imageUrl: string;
    name: string;
    title: string;
    githubProfile: string;
    style: any
  }
  
  // O componente é apenas uma função que recebe props e retorna JSX.
  // Usamos a desestruturação ({ name, title, imageUrl }) para pegar as props diretamente.
  function ProfileCard({ name, title, imageUrl, githubProfile, style}: ProfileCardProps) {
    // O retorno parece HTML, mas é JSX. É declarativo.
    // Estamos descrevendo O QUE queremos na tela, não COMO criar.
    return (
      <div className="card" style={{border: "2px solid white", padding: "8px", borderRadius: "19px", width: "200px",  margin: "0 auto", ...style}}>
        <img src={imageUrl} alt={`Foto de ${name}`} className="card-img" style={{
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        objectFit: "cover",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.3)",}} />
        <h2>{name}</h2>
        <p>{title}</p>
        <a href={githubProfile} target="_blank">{githubProfile}</a>
      </div>
    );
  }
  
  export default ProfileCard;