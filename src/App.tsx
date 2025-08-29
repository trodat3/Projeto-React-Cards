// 1. Importamos o CSS para estilização e nosso novo componente.
import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/ProfileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/131409431?s=400&u=4f25ffdd0e3d1bc686d9f983f1f9eca62bd0324f&v=4',
        name: 'João Pedro',
        title: 'Engenharia de Software',
        githubProfile: 'https://github.com/trodat3'
    },
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/164879803?v=4',
        name: 'Levi Luz Sousa',
        title: 'Engenharia de Software',
        githubProfile: 'https://github.com/livaibrr'
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/126813502?v=4',
        name: 'Yara Fernandes',
        title: 'Engenharia de Software',
        githubProfile: 'https://github.com/Yarafr'
    },
];

  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1 style={{fontSize: "30px"}}>Atividade 5: Importando perfil do Github</h1>
        <div className="profiles-container">
          {profilesData.map(profile => (
            <ProfileCard
              key={profile.id} // Chave especial para o React otimizar a lista
              name={profile.name}
              title={profile.title}
              imageUrl={profile.imageUrl}
              githubProfile={profile.githubProfile}
              style = {{marginBottom: "16px"}}
            />
          ))}
        </div>
    </div>
  );
}

export default App;