
import { useRef, useState } from 'react';
import {
    View,
    StyleSheet,
    PanResponder,
} from 'react-native';

import Svg, { Path } from 'react-native-svg';

export default function TshirtCropper() {

    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [size, setSize] = useState({
        width: 200,
        height: 220,
    });

    const positionRef = useRef(position);
    const sizeRef = useRef(size);

    // MOVE HANDLER
    const moveResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,

            onPanResponderGrant: () => {
                positionRef.current = position;
            },

            onPanResponderMove: (event, gesture) => {
                setPosition({
                    x: positionRef.current.x + gesture.dx,
                    y: positionRef.current.y + gesture.dy,
                });
            },
        })
    ).current;

    // RESIZE HANDLER
    const resizeResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,

            onPanResponderGrant: () => {
                sizeRef.current = size;
            },

            onPanResponderMove: (event, gesture) => {
                setSize({
                    width: Math.max(
                        120,
                        sizeRef.current.width + gesture.dx
                    ),
                    height: Math.max(
                        132,
                        sizeRef.current.height + gesture.dy
                    ),
                });
            },
        })
    ).current;

    return (
        <View
            style={[
                styles.container,
                {
                    width: size.width,
                    height: size.height,
                    transform: [
                        { translateX: position.x },
                        { translateY: position.y },
                    ],
                },
            ]}
        >
            {/* T-SHIRT MOVEMENT AREA */}
            <View
                {...moveResponder.panHandlers}
            >
                <Svg
                    width={size.width}
                    height={size.height}
                    viewBox="0 0 200 220"
                >
                    <Path
                        d="
                            M 60 20
                            L 85 10
                            L 100 30
                            L 115 10
                            L 140 20
                            L 190 65
                            L 165 100
                            L 145 85
                            L 145 210
                            L 55 210
                            L 55 85
                            L 35 100
                            L 10 65
                            Z
                        "
                        fill="rgba(255,255,255,0.15)"
                        stroke="red"
                        strokeWidth="3"
                    />
                </Svg>
            </View>

            {/* RESIZE HANDLE */}
            <View
                {...resizeResponder.panHandlers}
                style={styles.resizeHandle}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },

    resizeHandle: {
        position: 'absolute',
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'red',
        borderWidth: 2,
        borderColor: 'white',
        right: -5,
        bottom: -5,
        zIndex: 10,
        elevation: 10,
    },
});
