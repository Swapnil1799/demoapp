import React, { useRef, useState } from "react";
import { View, PanResponder, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function DrawingOverlay() {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const pathRef = useRef("");

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        const newPoint = `${gesture.moveX},${gesture.moveY} `;
        pathRef.current += newPoint;
        setCurrentPath(pathRef.current);
      },
      onPanResponderRelease: () => {
        setPaths([...paths, pathRef.current]);
        pathRef.current = "";
        setCurrentPath("");
      },
    })
  ).current;

  return (
    <View style={styles.overlay} {...panResponder.panHandlers}>
      <Svg height="100%" width="100%">
        {paths.map((d, i) => (
          <Path key={i} d={`M${d}`} stroke="red" strokeWidth={2} fill="none" />
        ))}
        {currentPath ? (
          <Path d={`M${currentPath}`} stroke="blue" strokeWidth={2} fill="none" />
        ) : null}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
});
