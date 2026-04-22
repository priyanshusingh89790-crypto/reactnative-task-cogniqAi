import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';
import { MaterialIcons, Feather } from '@expo/vector-icons';

export default function Hero() {
  return (
    <View style={styles.container}>

      <View style={styles.topIcons}>
        <View style={styles.iconBox}>
          <MaterialIcons name="lightbulb" size={20} color="#6C63FF" />
        </View>

        <View style={styles.iconBox}>
          <Feather name="target" size={20} color="#3B82F6" />
        </View>
      </View>

      <Text style={styles.heading}>
        Building <Text style={styles.highlight}>Intelligent</Text>, scalable AI solutions for the <Text style={styles.highlight}>Next</Text> Generation
      </Text>

      <Text style={styles.subText}>
        Your premier AI & Software engineering partner transforming ideas into reliable, high-performance products.
      </Text>

      <View style={styles.buttons}>
        <Button title="Explore our services" type="outline" />
        <Button title="Book a Strategy Call" />
      </View>
      <View style={styles.bottomIcon}>
        <View style={styles.iconBox}>
          <MaterialIcons name="star" size={20} color="#6C63FF" />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    alignItems: 'center',
  },

  topIcons: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  bottomIcon: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: 40,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  heading: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 32,
  },

  highlight: {
    color: '#6C63FF',
  },

  subText: {
    marginTop: 15,
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    paddingHorizontal: 10,
  },

  buttons: {
    marginTop: 25,
    width: '100%',
    gap: 12,
  },
});