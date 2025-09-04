import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { View, StyleSheet } from "react-native";
import Video from "react-native-video";

const VideoPlayer = forwardRef(({ onProgress }, ref) => {
  const playerRef = useRef(null);

  useImperativeHandle(ref, () => ({
    seekTo: (time) => {
      if (playerRef.current) {
        playerRef.current.seek(time);
      }
    },
  }));

  return (
    <View style={styles.container}>
      <Video
        ref={playerRef}
        source={{ uri: "https://www.w3schools.com/html/mov_bbb.mp4" }}
        style={styles.video}
        controls
        onProgress={(data) => onProgress(data.currentTime)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1 },
  video: { width: "100%", height: "100%" },
});

export default VideoPlayer;
