import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Comments({ currentTime, onSeek }) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    loadComments();
  }, []);

  const loadComments = async () => {
    const saved = await AsyncStorage.getItem("comments");
    if (saved) setComments(JSON.parse(saved));
  };

  const saveComments = async (newComments) => {
    await AsyncStorage.setItem("comments", JSON.stringify(newComments));
  };

  const addComment = () => {
    if (!comment.trim()) return;
    const newComment = { text: comment, time: currentTime };
    const updated = [...comments, newComment];
    setComments(updated);
    saveComments(updated);
    setComment("");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => onSeek(item.time)}>
            <Text style={styles.comment}>
              [{item.time.toFixed(1)}s] {item.text}
            </Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={comment}
          onChangeText={setComment}
          placeholder="Write a comment..."
        />
        <TouchableOpacity style={styles.button} onPress={addComment}>
          <Text style={{ color: "white" }}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  comment: { padding: 5, borderBottomWidth: 1, borderColor: "#ddd" },
  inputRow: { flexDirection: "row", alignItems: "center" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 5,
    marginRight: 5,
  },
  button: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
  },
});
