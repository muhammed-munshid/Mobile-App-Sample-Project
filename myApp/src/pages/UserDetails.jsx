import {
    IonPage, IonHeader, IonToolbar,
    IonTitle, IonContent, IonBackButton, IonButtons
} from '@ionic/react';

import { useParams } from 'react-router-dom';

export default function UserDetails() {
    const { id } = useParams();
    const users = [
        { id: 1, name: "Ali" },
        { id: 2, name: "Rahul" },
        { id: 3, name: "Sara" }
    ];

    const user = users.find(u => u.id == id);

    if (!user) return <p>User not found</p>;

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonBackButton defaultHref="/users" />
                    </IonButtons>
                    <IonTitle>Details</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <h2>Name: {user.name}</h2>
                <p>ID: {user.id}</p>
            </IonContent>
        </IonPage>
    );
}
