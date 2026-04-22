import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Button({ title, type = "primary" }: any) {
  
  if (type === "primary") {
    return (
      <TouchableOpacity activeOpacity={0.8}>
        <LinearGradient
          colors={['#1E3A8A', '#6C63FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.primary}
        >
          <Text style={styles.primaryText}>{title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.outline}>
      <Text style={styles.outlineText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  primary: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  primaryText: {
    color: 'white',
    fontWeight: '600',
  },

  outline: {
    borderWidth: 1,
    borderColor: '#6C63FF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  outlineText: {
    color: '#6C63FF',
    fontWeight: '600',
  },
});