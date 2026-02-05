import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonList, IonItem, IonLabel, IonButtons, IonMenuButton } from '@ionic/react';

const Tabla: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    const n = parseInt(numero);
    if (!isNaN(n)) {
      const resultados: string[] = [];
      for (let i = 1; i <= 13; i++) {
        resultados.push(`${n} x ${i} = ${n * i}`);
      }
      setTabla(resultados);
    } else {
      setTabla([]);
      alert('Ingrese un número válido');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle className="ion-text-center">Generar Tabla (x13)</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonItem>
              <IonInput 
                label="Número" 
                labelPlacement="floating" 
                type="number" 
                value={numero} 
                onIonInput={(e) => setNumero(e.detail.value!)} 
                placeholder="Ej: 5"
              ></IonInput>
            </IonItem>

            <div className="ion-margin-top ion-text-center">
              <IonButton expand="block" onClick={generarTabla}>
                Generar
              </IonButton>
            </div>

            {tabla.length > 0 && (
              <IonList className="ion-margin-top">
                {tabla.map((linea, index) => (
                  <IonItem key={index}>
                    <IonLabel>{linea}</IonLabel>
                  </IonItem>
                ))}
              </IonList>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Tabla;
