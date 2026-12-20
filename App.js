import { useState } from 'react'
import {
    StyleSheet,
    View,
    Text,
    Button,
    Image
} from 'react-native'

import * as ImagePicker from 'expo-image-picker';

import TshirtCropper from './TshirtCropper';

export default function App () {
    const [image, setImage] = useState(null);

    const uploadPhoto = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: false,
            quality: 1,
        });

        if(!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Shirt Checker</Text>

            <Text style={styles.subtitle}>
                Find your ideal shirt color
            </Text>

            <Button
                title="Upload photo"
                onPress={uploadPhoto}
            />

            {image && (
                <View style={styles.previewContainer}>
                    <Image
                        source={{ uri: image }}
                        style={styles.preview}
                        resizeMode="contain"
                    />

                    <View style={styles.cropper}>
                        <TshirtCropper />
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },

    preview: {
        width: '100%',
        height: 400,
        marginTop: 25,
    },

    previewContainer: {
        width: '100%',
        height: 400,
        marginTop: 25,
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },

    cropper: {
        position: 'absolute',
    },
})