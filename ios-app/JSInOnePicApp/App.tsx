/**
 * JavaScript in One Pic - Mobile App
 * A simple educational app for learning JavaScript concepts
 *
 * @format
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [selectedTopic, setSelectedTopic] = React.useState('basics');

  const topics = {
    basics: {
      title: 'JavaScript Basics',
      content: [
        'Variables: let, const, var',
        'Data Types: string, number, boolean, null, undefined',
        'Functions: function declaration, arrow functions',
        'Operators: arithmetic, comparison, logical',
      ]
    },
    objects: {
      title: 'Objects & Arrays',
      content: [
        'Object literals: { key: value }',
        'Array methods: push, pop, map, filter',
        'Destructuring: const { name } = object',
        'Spread operator: ...array, ...object',
      ]
    },
    async: {
      title: 'Async Programming',
      content: [
        'Promises: new Promise((resolve, reject) => {})',
        'Async/Await: async function, await promise',
        'Fetch API: fetch(url).then(response => response.json())',
        'Error handling: try/catch blocks',
      ]
    }
  };

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.darkContainer]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.header}>
        <Text style={[styles.title, isDarkMode && styles.darkText]}>
          JavaScript in One Pic
        </Text>
        <Text style={[styles.subtitle, isDarkMode && styles.darkSubtext]}>
          Learn JavaScript concepts quickly
        </Text>
      </View>

      <View style={styles.topicButtons}>
        {Object.keys(topics).map((topicKey) => (
          <TouchableOpacity
            key={topicKey}
            style={[
              styles.topicButton,
              selectedTopic === topicKey && styles.selectedButton,
              isDarkMode && styles.darkButton,
            ]}
            onPress={() => setSelectedTopic(topicKey)}
          >
            <Text style={[
              styles.buttonText,
              selectedTopic === topicKey && styles.selectedButtonText,
              isDarkMode && styles.darkButtonText,
            ]}>
              {topics[topicKey].title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.topicContent}>
          <Text style={[styles.topicTitle, isDarkMode && styles.darkText]}>
            {topics[selectedTopic].title}
          </Text>
          {topics[selectedTopic].content.map((item, index) => (
            <View key={index} style={styles.contentItem}>
              <Text style={[styles.bullet, isDarkMode && styles.darkText]}>•</Text>
              <Text style={[styles.contentText, isDarkMode && styles.darkText]}>
                {item}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
  },
  darkText: {
    color: '#ffffff',
  },
  darkSubtext: {
    color: '#cccccc',
  },
  topicButtons: {
    flexDirection: 'row',
    padding: 15,
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  topicButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    margin: 5,
  },
  darkButton: {
    backgroundColor: '#333333',
  },
  selectedButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '600',
  },
  darkButtonText: {
    color: '#ffffff',
  },
  selectedButtonText: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  topicContent: {
    marginBottom: 20,
  },
  topicTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },
  contentItem: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingLeft: 10,
  },
  bullet: {
    color: '#007AFF',
    fontSize: 16,
    marginRight: 10,
    fontWeight: 'bold',
  },
  contentText: {
    fontSize: 16,
    color: '#333333',
    flex: 1,
    lineHeight: 24,
  },
});

export default App;
