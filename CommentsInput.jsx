import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CommentInput({ currentTime, onToggleDrawing, isDrawing }) {
  const [comment, setComment] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.timestamp}>{currentTime.toFixed(1)}s</Text>

      <TextInput
        style={styles.input}
        placeholder="Write your comment here"
        value={comment}
        onChangeText={setComment}
      />

      <TouchableOpacity style={styles.icon} onPress={onToggleDrawing}>
        <Text style={{ fontSize: 18 }}>{isDrawing ? "✏️" : "🖊️"}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.icon}>
        <Text style={{ fontSize: 18 }}>🎨</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={{ color: "white" }}>Comment</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  timestamp: { marginRight: 8, color: "#555" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 8,
    marginRight: 6,
  },
  icon: { marginHorizontal: 4 },
  button: {
    backgroundColor: "#4A3F15",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
});
