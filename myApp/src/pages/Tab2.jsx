import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonRow, IonTitle, IonToolbar } from '@ionic/react';
// import ExploreContainer from '../components/ExploreContainer';
import './Tab2.css';
import { useState } from 'react';

const Tab2 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSave = () => {
    alert(`${name} - ${email}`);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>User Details</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonItem>
              <IonLabel position="stacked">Name</IonLabel>
              <IonInput
                type="text"
                value={name}
                onIonChange={(e) => setName(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Email</IonLabel>
              <IonInput
                type="email"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value)}
              />
            </IonItem>

            <IonButton expand="block" onClick={handleSave}>
              Save
            </IonButton>

          </IonCardContent>
        </IonCard>

        <IonGrid>
          <IonRow size="8">
            <IonCol size="12">
              <IonCard>
                <IonCardContent>
                  Users
                  <h2>120</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

          </IonRow>
          <IonRow>

            <IonCol size="4">
              <IonCard>
                <IonCardContent>
                  Users
                  <h2>120</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

            <IonCol size="4">
              <IonCard>
                <IonCardContent>
                  Users
                  <h2>120</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

            <IonCol size="4">
              <IonCard>
                <IonCardContent>
                  Orders
                  <h2>45</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

          </IonRow>

          <IonRow>

            <IonCol size="3">
              <IonCard>
                <IonCardContent>
                  Revenue
                  <h2>$1200</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

            <IonCol size="6">
              <IonCard>
                <IonCardContent>
                  Users
                  <h2>120</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

            <IonCol size="3">
              <IonCard>
                <IonCardContent>
                  Products
                  <h2>18</h2>
                </IonCardContent>
              </IonCard>
            </IonCol>

          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
