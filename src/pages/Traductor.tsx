import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonButtons, IonMenuButton, IonItem } from '@ionic/react';

const Traductor: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [letras, setLetras] = useState<string>('');

  const convertirALetras = (num: number): string => {
    if (num < 1 || num > 1000) return 'Ingrese un número entre 1 y 1000';

    const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const decenas = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

    if (num === 1000) return 'mil';
    if (num === 0) return 'cero';

    let resultado = '';

    if (num >= 100) {
      if (num === 100) return 'cien';
      const cent = Math.floor(num / 100);
      resultado += centenas[cent] + ' ';
      num %= 100;
    }

    if (num >= 10 && num <= 29) {
        if (num === 10) return resultado + 'diez';
        if (num === 11) return resultado + 'once';
        if (num === 12) return resultado + 'doce';
        if (num === 13) return resultado + 'trece';
        if (num === 14) return resultado + 'catorce';
        if (num === 15) return resultado + 'quince';
        if (num >= 16 && num <= 19) return resultado + 'dieci' + unidades[num - 10];
        if (num === 20) return resultado + 'veinte';
        if (num >= 21 && num <= 29) return resultado + 'veinti' + unidades[num - 20];
    } else if (num >= 30) {
      const dec = Math.floor(num / 10);
      resultado += decenas[dec];
      num %= 10;
      if (num > 0) {
        resultado += ' y ' + unidades[num];
      }
    } else if (num > 0) {
      resultado += unidades[num];
    }

    return resultado.trim();
  };

  const traducir = () => {
    const n = parseInt(numero);
    if (!isNaN(n)) {
      setLetras(convertirALetras(n));
    } else {
      setLetras('Número no válido');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Traductor de Números</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle className="ion-text-center">Convertir Número a Letras</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonItem>
              <IonInput 
                label="Número (1-1000)" 
                labelPlacement="floating" 
                type="number" 
                value={numero} 
                onIonInput={(e) => setNumero(e.detail.value!)} 
                min="1" 
                max="1000"
              ></IonInput>
            </IonItem>

            <div className="ion-margin-top ion-text-center">
              <IonButton expand="block" onClick={traducir}>
                Traducir
              </IonButton>
            </div>

            {letras && (
              <div className="ion-margin-top ion-text-center">
                <h3>En letras:</h3>
                <p style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'var(--ion-color-primary)' }}>
                  {letras}
                </p>
              </div>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Traductor;
