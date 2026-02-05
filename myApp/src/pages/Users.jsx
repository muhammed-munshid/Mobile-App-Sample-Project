import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonList, IonItem
} from '@ionic/react';

import { useHistory } from 'react-router-dom';

export default function Users() {
  const history = useHistory();

  const users = [
    { id: 1, name: "Aswin" },
    { id: 2, name: "Adhil" },
    { id: 3, name: "Hashif" }
  ];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Users</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {users.map(user => (
            <IonItem
              key={user.id}
              button
              onClick={() =>
                history.push(`/user-details/${user.id}`, user)
              }
            >
              {user.name}
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
