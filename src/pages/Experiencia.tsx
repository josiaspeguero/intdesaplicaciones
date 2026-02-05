import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonButtons, IonMenuButton } from '@ionic/react';

const Experiencia: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Experiencia Personal</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle className="ion-text-center">Mi Experiencia</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p className="ion-margin-bottom ion-text-justify">
              Aquí presento un video explicando cómo fue el proceso de desarrollo de esta aplicación móvil con Ionic y React.
            </p>

            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe width="560" height="315" src="https://www.youtube.com/embed/bp9S5mavs50?si=VQHKboipSYQTJwg6" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
            </div>

            <p className="ion-margin-top ion-text-center ion-text-small">
              (Video de ejemplo: Rick Astley - Never Gonna Give You Up)
            </p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Experiencia;
