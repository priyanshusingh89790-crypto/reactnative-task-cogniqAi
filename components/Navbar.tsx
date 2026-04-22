import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <View style={styles.navbar}>
        <Text style={styles.logo}>Cogniq AI</Text>

        <TouchableOpacity onPress={() => setOpen(!open)}>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
      </View>

      {open && (
        <View style={styles.menuContainer}>
          <Text style={styles.link}>Home</Text>
          <Text style={styles.link}>About Us</Text>
          <Text style={styles.link}>Services</Text>
          <Text style={styles.link}>Our Lab</Text>
          <Text style={styles.link}>Blogs</Text>
<LinearGradient
      colors={['#1E3A8A', '#6C63FF']} 
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }} 
      style={styles.contactBtn}
    >
      <Text style={styles.contactText}>Contact Us</Text>
    </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 18,
    fontWeight: '700',
  },

  menu: {
    fontSize: 26,
  },

  menuContainer: {
    marginTop: 15,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    gap: 12,
    elevation: 3, 
  },

  link: {
    fontSize: 16,
    color: '#333',
  },

  contactBtn: {
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactText: {
    color: 'white',
    fontWeight: '600',
  },
});