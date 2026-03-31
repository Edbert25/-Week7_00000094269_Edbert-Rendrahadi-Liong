import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';

// 🔥 IMPORT DATA JSON
import users from './data.json';

const UserItem = ({ item, index }: any) => {
  const router = useRouter();

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);

  useEffect(() => {
    // ✅ ANIMASI + DELAY BEDA TIAP ITEM
    opacity.value = withDelay(
      index * 300,
      withTiming(1, { duration: 500 })
    );

    translateY.value = withDelay(
      index * 300,
      withTiming(0, { duration: 500 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: opacity.value },
      ],
    };
  });

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: '/profile',
          params: {
            id: String(item.id),
            name: item.name,
            email: item.email,
            photo: item.photo,
          },
        })
      }
    >
      <Animated.View style={[styles.card, animatedStyle]}>
        
        {/* FOTO USER */}
        <Image source={{ uri: item.photo }} style={styles.image} />

        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.email}>{item.email}</Text>
        </View>

      </Animated.View>
    </TouchableOpacity>
  );
};

export default function UserList() {
  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item, index }) => (
          <UserItem item={item} index={index} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  email: {
    color: 'gray',
  },
});