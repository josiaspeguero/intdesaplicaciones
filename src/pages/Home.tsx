import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonImg, IonButtons, IonMenuButton } from '@ionic/react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Página Inicial</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Página Inicial</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', height: '100%' }}>
          <IonCard style={{ maxWidth: '400px', width: '100%' }}>
            <IonImg 
              src="https://media.licdn.com/dms/image/v2/D4D03AQEMzZERTjT5BQ/profile-displayphoto-scale_400_400/B4DZpGcVs6H4Ag-/0/1762118426313?e=1772064000&v=beta&t=g52QmhRPeBw9ZV67MINzvlEYzyeyebphz10rD34Feu4" 
              alt="Foto Personal"
              style={{ width: '150px', height: '150px', margin: '20px auto', borderRadius: '50%' }}
            />
            <IonCardHeader>
              <IonCardTitle className="ion-text-center">Mi Perfil</IonCardTitle>
              <IonCardSubtitle className="ion-text-center">Desarrollador de Aplicaciones</IonCardSubtitle>
            </IonCardHeader>

            <IonCardContent className="ion-text-center">
              <h2>Nombre: Josias</h2>
              <h2>Apellido: Peguero</h2>
              <p>Correo: 20240165@itla.edu.do</p>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
