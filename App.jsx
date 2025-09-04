import React, { useRef, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import VideoPlayer from "./src/components/VideoPlayer";
import Comments from "./src/components/Comment";
import DrawingOverlay from "./src/components/DrawingOverlay";
import CommentInput from "./src/components/CommentsInput";

export default function App() {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleSeek = (time) => {
    if (videoRef.current) videoRef.current.seekTo(time);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Nothing 14 Launch</Text>
      </View>

      <View style={styles.videoWrapper}>
        <VideoPlayer ref={videoRef} onProgress={setCurrentTime} />
        {isDrawing && <DrawingOverlay />}
      </View>

      <Comments currentTime={currentTime} onSeek={handleSeek} />

      <CommentInput
        currentTime={currentTime}
        onToggleDrawing={() => setIsDrawing(!isDrawing)}
        isDrawing={isDrawing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerText: { fontSize: 16, fontWeight: "bold" },
  videoWrapper: { width: "100%", height: 250, borderRadius: 12, overflow: "hidden" },
});
