import { useEffect, useState } from "react";
import { Button, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Task = { title: string; done: boolean };

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("tasks").then((saved) => {
      if (saved) setTasks(JSON.parse(saved));
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, loaded]);

  function addTask() {
    if (!text.trim()) return;
    setTasks([...tasks, { title: text.trim(), done: false }]);
    setText("");
  }

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>RelayOne</Text>
      <Text>Share the care, together.</Text>
      <TextInput style={styles.box} value={text} onChangeText={setText} placeholder="Add a care task" />
      <Button title="Add" onPress={addTask} disabled={!loaded} />
      {tasks.map((task, i) => (
        <Pressable
          key={i}
          style={styles.box}
          onPress={() => setTasks(tasks.map((t, j) => (j === i ? { ...t, done: !t.done } : t)))}
          onLongPress={() => setTasks(tasks.filter((_, j) => j !== i))}
        >
          <Text style={task.done && styles.done}>{task.title}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 24, paddingTop: 72, gap: 12 },
  heading: { fontSize: 28, fontWeight: "bold" },
  box: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12 },
  done: { textDecorationLine: "line-through", color: "#888" },
});
