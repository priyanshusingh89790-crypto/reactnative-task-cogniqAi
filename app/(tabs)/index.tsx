import { View, StyleSheet } from 'react-native';
import Navbar from '../../components/Navbar';
import Hero from '../../components/Hero';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Navbar />
      <Hero />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fc',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
});