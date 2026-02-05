import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonButtons, IonMenuButton, IonItem } from '@ionic/react';

const Sumadora: React.FC = () => {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [resultado, setResultado] = useState<number | null>(null);

  const sumar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (!isNaN(n1) && !isNaN(n2)) {
      setResultado(n1 + n2);
    } else {
      setResultado(null);
      alert('Por favor ingrese números válidos');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Sumadora</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle className="ion-text-center">Sumar dos números</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonItem>
              <IonInput 
                label="Número 1" 
                labelPlacement="floating" 
                type="number" 
                value={num1} 
                onIonInput={(e) => setNum1(e.detail.value!)} 
                placeholder="Ingrese el primer número"
              ></IonInput>
            </IonItem>

            <IonItem>
              <IonInput 
                label="Número 2" 
                labelPlacement="floating" 
                type="number" 
                value={num2} 
                onIonInput={(e) => setNum2(e.detail.value!)} 
                placeholder="Ingrese el segundo número"
              ></IonInput>
            </IonItem>

            <div className="ion-margin-top ion-text-center">
              <IonButton expand="block" onClick={sumar}>
                Calcular Suma
              </IonButton>
            </div>

            {resultado !== null && (
              <div className="ion-margin-top ion-text-center">
                <h2>Resultado: {resultado}</h2>
              </div>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Sumadora;
