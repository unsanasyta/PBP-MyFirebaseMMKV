import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';

export interface Mahasiswa {
  id: string;
  Nama: string;
  NIM: string;
  Angkatan: string;
  ['Program Studi']: string;
}

const MahasiswaScreen: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);

  useEffect(() => {
    const subscriber = firestore()
      .collection('mahasiswa')
      .onSnapshot(querySnapshot => {
        const listMahasiswa: Mahasiswa[] = [];

        querySnapshot.forEach(documentSnapshot => {
          const data = documentSnapshot.data() as any;

          listMahasiswa.push({
            id: documentSnapshot.id,
            Nama: data.Nama,
            NIM: data.NIM,
            Angkatan: data.Angkatan,
            ['Program Studi']: data['Program Studi'],
          });
        });

        setMahasiswa(listMahasiswa);
        setLoading(false);
      });

    return () => subscriber();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#A78BFA" />
        <Text style={styles.loadingText}>Memuat data mahasiswa...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Daftar Mahasiswa</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{mahasiswa.length} Mahasiswa</Text>
        </View>
      </View>

      <FlatList
        data={mahasiswa}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item, index }) => (
          <View style={[
            styles.card,
            { backgroundColor: getCardColor(index) }
          ]}>
            <View style={styles.cardHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.Nama.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.cardHeaderText}>
                <Text style={styles.nama}>{item.Nama}</Text>
                <Text style={styles.nim}>{item.NIM}</Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Program Studi</Text>
                <Text style={styles.infoValue}>{item['Program Studi']}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Angkatan</Text>
                <Text style={styles.infoValue}>{item.Angkatan}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

// Fungsi untuk memberikan warna berbeda pada setiap card
const getCardColor = (index: number): string => {
  const colors = [
    '#FFF5F7', // Pink pastel
    '#F5F3FF', // Purple pastel
    '#F0F9FF', // Blue pastel
    '#F0FDF4', // Green pastel
    '#FFFBEB', // Yellow pastel
  ];
  return colors[index % colors.length];
};

export default MahasiswaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFBFF',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#9B86BD',
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#F5E6FF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#D4A5FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#6B4C9A',
  },
  badge: {
    backgroundColor: '#A78BFA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0E6FF',
    shadowColor: '#D4A5FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#A78BFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  cardHeaderText: {
    flex: 1,
  },
  nama: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6B4C9A',
    marginBottom: 2,
  },
  nim: {
    fontSize: 14,
    color: '#9B86BD',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8D5F2',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#9B86BD',
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#6B4C9A',
    fontWeight: '600',
  },
});