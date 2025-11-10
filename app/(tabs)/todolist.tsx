import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface TodoItem {
  id: string;
  text: string;
  createdAt: Date;
}

export default function TodoListScreen() {
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const addTodo = () => {
    if (todoText.trim() === '') {
      Alert.alert('Lỗi', 'Vui lòng nhập nội dung công việc!');
      return;
    }

    const newTodo: TodoItem = {
      id: Date.now().toString(),
      text: todoText.trim(),
      createdAt: new Date(),
    };

    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setTodoText('');
  };

  const deleteTodo = (id: string) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa công việc này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
          },
        },
      ]
    );
  };

  const handleLongPress = (id: string) => {
    deleteTodo(id);
  };

  const renderTodoItem = ({ item, index }: { item: TodoItem; index: number }) => (
    <TouchableOpacity
      style={styles.todoItem}
      onLongPress={() => handleLongPress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.todoContent}>
        <View style={styles.todoNumber}>
          <ThemedText style={styles.todoNumberText}>{index + 1}</ThemedText>
        </View>
        <ThemedText style={styles.todoText}>{item.text}</ThemedText>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteTodo(item.id)}
        >
          <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Danh Sách Công Việc</ThemedText>
      
      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Nhập công việc mới..."
          placeholderTextColor="#999"
          value={todoText}
          onChangeText={setTodoText}
          onSubmitEditing={addTodo}
          multiline
          maxLength={200}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <ThemedText style={styles.addButtonText}>Thêm</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Todo Count */}
      <View style={styles.countContainer}>
        <ThemedText style={styles.countText}>
          Tổng cộng có {todos.length} công việc
        </ThemedText>
      </View>

      {/* Todo List */}
      {todos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>📋</ThemedText>
          <ThemedText style={styles.emptySubText}>
            Chưa có công việc nào
          </ThemedText>
          <ThemedText style={styles.emptyHint}>
            Thêm công việc đầu tiên của bạn!
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={item => item.id}
          style={styles.todoList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.todoListContent}
        />
      )}

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <ThemedText style={styles.instructionsText}>
          Nhấn giữ hoặc nhấn nút "✕" để xóa công việc
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    paddingHorizontal: 4,
    gap: 8,
  },
  textInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#007AFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    minHeight: 44,
    maxHeight: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    minWidth: 60,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  countContainer: {
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  countText: {
    fontSize: 13,
    opacity: 0.7,
  },
  todoList: {
    flex: 1,
    marginHorizontal: 4,
  },
  todoListContent: {
    paddingBottom: 16,
    flexGrow: 1,
  },
  todoItem: {
    marginBottom: 8,
  },
  todoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  todoNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  todoNumberText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  todoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    color: '#333',
    paddingRight: 8,
  },
  deleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    flexShrink: 0,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    opacity: 0.8,
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: 13,
    opacity: 0.6,
    textAlign: 'center',
  },
  instructionsContainer: {
    paddingTop: 12,
    paddingHorizontal: 4,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    alignItems: 'center',
    marginTop: 8,
  },
  instructionsText: {
    fontSize: 11,
    opacity: 0.6,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});