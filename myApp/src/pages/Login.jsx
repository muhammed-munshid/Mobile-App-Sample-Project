import {
    IonPage, IonHeader, IonToolbar, IonTitle,
    IonContent, IonItem, IonLabel, IonInput, IonButton
} from '@ionic/react';
import { useState } from 'react';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    // const isValid = () => {
    //     if (!email) return "Email required";
    //     if (!password) return "Password required";
    //     return null;
    // };

    // const error = isValid();
    // if (error) {
    //     alert(error);
    //     return;
    // }

    const handleLogin = () => {
        console.log(email, password);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Login</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">

                <IonItem>
                    <IonLabel position="stacked">Email</IonLabel>
                    <IonInput
                        type="email"
                        value={email}
                        onIonChange={e => setEmail(e.detail.value)}
                    />
                </IonItem>

                <IonItem>
                    <IonLabel position="stacked">Password</IonLabel>
                    <IonInput
                        type="password"
                        value={password}
                        onIonChange={e => setPassword(e.detail.value)}
                    />
                </IonItem>

                <IonButton expand="block" onClick={handleLogin}>
                    Login
                </IonButton>

            </IonContent>
        </IonPage>
    );
}
