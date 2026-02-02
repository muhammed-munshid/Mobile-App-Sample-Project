import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';
import { useState } from 'react';

const Tab1 = () => {
  const [name, setName] = useState("");

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 1</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 1</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          {/* <ExploreContainer name="Tab 1 page" /> */}
          <p>This is additional content inside Tab 1.</p>
          <IonButton onClick={() => alert("Hello")} color="success">Save</IonButton>
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>John</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              MERN Developer
            </IonCardContent>
          </IonCard>
          <IonButton routerLink="/users">
            Go Users
          </IonButton>
          <IonButton routerLink="/login">
            Login
          </IonButton>

          <IonList>
            <IonItem button onClick={() => alert("Profile clicked")}>Profile</IonItem>
            <IonItem>Settings</IonItem>
            <IonItem>Logout</IonItem>
            <IonLabel>Name</IonLabel>
            <IonInput />
          </IonList>

        </IonContent>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
