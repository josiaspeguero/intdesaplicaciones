import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/react';

import { useLocation } from 'react-router-dom';
import { homeOutline, calculatorOutline, textOutline, gridOutline, videocamOutline } from 'ionicons/icons';
import './Menu.css';

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: 'Página Inicial',
    url: '/home',
    iosIcon: homeOutline,
    mdIcon: homeOutline
  },
  {
    title: 'Sumadora',
    url: '/sumadora',
    iosIcon: calculatorOutline,
    mdIcon: calculatorOutline
  },
  {
    title: 'Traductor',
    url: '/traductor',
    iosIcon: textOutline,
    mdIcon: textOutline
  },
  {
    title: 'Tabla Multiplicar',
    url: '/tabla',
    iosIcon: gridOutline,
    mdIcon: gridOutline
  },
  {
    title: 'Experiencia',
    url: '/experiencia',
    iosIcon: videocamOutline,
    mdIcon: videocamOutline
  }
];

const Menu: React.FC = () => {
  const location = useLocation();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Menú</IonListHeader>
          <IonNote>20240165@itla.edu.do</IonNote>
          {appPages.map((appPage, index) => {
            return (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem className={location.pathname === appPage.url ? 'selected' : ''} routerLink={appPage.url} routerDirection="none" lines="none" detail={false}>
                  <IonIcon aria-hidden="true" slot="start" ios={appPage.iosIcon} md={appPage.mdIcon} />
                  <IonLabel>{appPage.title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
