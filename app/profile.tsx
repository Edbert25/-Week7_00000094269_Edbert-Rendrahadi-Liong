import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();
  const { id, name, email, photo } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      
      {/* FOTO */}
      <Image source={{ uri: photo as string }} style={styles.image} />

      {/* NAMA */}
      <Text style={styles.name}>
        {name}'s Profile
      </Text>

      {/* EMAIL */}
      <Text style={styles.email}>
        {email}
      </Text>

      {/* BUTTON KE HOME */}
      <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={styles.link}>Go to Home Screen</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', 
  },
  email: {
    fontSize: 14,
    color: '#bbbbbb',
    marginBottom: 12,
  },
  link: {
    fontSize: 14,
    color: '#4da6ff', 
    marginTop: 10,
  },
});