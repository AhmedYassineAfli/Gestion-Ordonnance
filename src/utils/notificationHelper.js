import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';

// Configure how notifications behave when the app is in foreground
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function registerForPushNotificationsAsync() {
    try {
        console.log('📱 Initializing notifications...');

        if (Platform.OS === 'android') {
            await Notifications.setNotificationChannelAsync('default', {
                name: 'default',
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: '#0D9488',
            });
            console.log('✅ Android notification channel created');
        }

        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        console.log('📋 Current permission status:', existingStatus);

        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
            console.log('📋 New permission status:', status);
        }

        if (finalStatus !== 'granted') {
            console.warn('⚠️ Notification permissions not granted!');
            Alert.alert(
                'Notifications désactivées',
                'Veuillez activer les notifications dans les paramètres de votre appareil pour recevoir les alertes.'
            );
            return false;
        }

        console.log('✅ Notifications initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Error initializing notifications:', error);
        return false;
    }
}

export async function sendLocalNotification(title, body) {
    try {
        console.log('🔔 Sending notification:', title, '-', body);

        const identifier = await Notifications.scheduleNotificationAsync({
            content: {
                title: title,
                body: body,
                sound: true,
                priority: Notifications.AndroidNotificationPriority.HIGH,
            },
            trigger: null, 
        });

        console.log('✅ Notification sent with ID:', identifier);
        return identifier;
    } catch (error) {
        console.error('❌ Error sending notification:', error);
        Alert.alert('Erreur', 'Impossible d\'envoyer la notification');
        return null;
    }
}
