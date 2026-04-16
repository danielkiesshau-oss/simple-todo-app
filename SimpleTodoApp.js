import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SimpleTodoApp = () => {
  const [todos, setTodos] = useState([
    { id: '1', title: 'Welcome to simple tasks', completed: true },
    { id: '2', title: 'Book an appointment', completed: false },
    { id: '3', title: 'Set priority based on Eisenhower matrix', completed: true },
    { id: '4', title: 'Mad men research', completed: false },
    { id: '5', title: 'Pay ICICI credit card bill', completed: false },
    { id: '6', title: 'External SSD/Monitor', completed: false },
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addTodo = () => {
    if (newTaskText.trim()) {
      setTodos([...todos, { id: Date.now().toString(), title: newTaskText, completed: false }]);
      setNewTaskText('');
    }
  };

  return (
    <LinearGradient
      colors={['#5E54F6', '#F6A5CB', '#C37151']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#5E54F6" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="menu" size={24} color="#fff" />
          <Text style={styles.headerTitle}>Simple To-Do</Text>
        </View>
        <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
      </View>

      {/* Main Content */}
      <View style={styles.contentWrapper}>
        <View style={styles.content}>
          {/* Pinned Section */}
          <View style={styles.pinnedHeader}>
            {[...Array(8)].map((_, i) => (
              <View key={i} style={styles.pin} />
            ))}
          </View>

          {/* Todo List */}
          <ScrollView
            style={styles.listContainer}
            nestedScrollEnabled={false}
          >
            {todos.map((item, index) => (
              <View key={item.id}>
                <TouchableOpacity
                  style={styles.todoItem}
                  onPress={() => toggleTodo(item.id)}
                >
                  <MaterialCommunityIcons
                    name={item.completed ? 'checkbox-marked' : 'checkbox-blank-outline'}
                    size={24}
                    color={item.completed ? '#4E4E4E' : '#000'}
                  />
                  <Text
                    style={[
                      styles.todoText,
                      item.completed && styles.todoTextCompleted,
                    ]}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  {item.id === '6' && (
                    <TouchableOpacity onPress={() => deleteTodo(item.id)}>
                      <MaterialCommunityIcons name="close" size={24} color="#999" />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
                <View style={styles.divider} />
              </View>
            ))}

            {/* Add Task Button */}
            <TouchableOpacity
              style={styles.addTaskContainer}
              onPress={addTodo}
            >
              <MaterialCommunityIcons name="plus" size={24} color="#666" />
              <Text style={styles.addTaskText}>Add task</Text>
            </TouchableOpacity>
            <View style={styles.divider} />

            {/* Input for new task */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Type a task..."
                placeholderTextColor="#CCC"
                value={newTaskText}
                onChangeText={setNewTaskText}
                onSubmitEditing={addTodo}
              />
              {newTaskText.trim() && (
                <TouchableOpacity onPress={addTodo}>
                  <MaterialCommunityIcons name="check" size={24} color="#5E54F6" />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.divider} />
          </ScrollView>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: StatusBar.currentHeight || 0,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Inter',
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  pinnedHeader: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#fff',
  },
  pin: {
    width: 4,
    height: 38,
    backgroundColor: '#4E4E4E',
    borderRadius: 2,
  },
  listContainer: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    fontFamily: 'Inter',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  addTaskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  addTaskText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    fontFamily: 'Inter',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    color: '#000',
  },
});

export default SimpleTodoApp;
