
import { useState } from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState('back');

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>We need camera permission to continue.</Text>
                <Button
                    title="Allow Camera"
                    onPress={requestPermission}
                />
            </SafeAreaView>
        );
    }

    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing={facing}
                onCameraReady={() => {
                    console.log("Camera is ready!");
                }}
                onMountError={(error) => {
                    console.log("Camera error:", error);
                }}
            />

            <View style={styles.controls}>
                <Button
                    title="Flip Camera"
                    onPress={() => {
                        setFacing(current =>
                            current === 'back' ? 'front' : 'back'
                        );
                    }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        padding: 20,
        gap: 12,
    },
    camera: {
        flex: 1,
    },
    controls: {
      position: 'absolute',
      bottom: 40,
      alignSelf: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 30,
    },
});
