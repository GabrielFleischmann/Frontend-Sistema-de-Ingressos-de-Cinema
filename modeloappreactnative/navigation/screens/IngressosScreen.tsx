import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Ingressos'>;

export type Ingresso = {
  id: number;
  preco: number;
  tipo: string;
  sessao: number;
  cliente : number;
  pagamento : number;
};

const IngressosScreen = ({ navigation }: Props) => {

  const [ingressos, setIngressos] = useState<Ingresso[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIngressos = async () => {
    setLoading(true);
    const response = await fetch('http://localhost:8000/ingressos/');
    const data = await response.json();
    setIngressos(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchIngressos();
    }, [])
  );

  const handleDelete = async (id: number) => {
    const res = await fetch(`http://localhost:8000/ingressos/${id}/`, {
      method: 'DELETE',
    });
    setIngressos(prev => prev.filter(c => c.id !== id));
  };

  const renderItem = ({ item }: { item: Ingresso }) => (
    <View style={styles.card}>
        <Text style={styles.preco}>R$ {item.preco}</Text>
        <Text style={styles.tipo}>{item.tipo}</Text>
        <Text style={styles.sessao}>Sessão (ID): {item.sessao}</Text>
        <Text style={styles.cliente}>Cliente (ID): {item.cliente}</Text>
        <Text style={styles.cliente}>Pagamento (ID): {item.pagamento}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditIngresso', { ingresso: item })}
      >
      <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
      >
      <Text style={styles.editText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  return ( 
    <View style={styles.container}>
      <Text style={styles.title}>Ingressos</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <FlatList
          data={ingressos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('CreateIngresso')}
    >
      <Ionicons name="add" size={28} color="#fff"  />
    </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
    alignSelf: 'center',
  },
  card: {
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  preco: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },
  tipo: {
    fontSize: 15,
    fontStyle: 'italic',
    color: '#252525ff',
    marginTop: 4,
  },
  sessao: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  cliente: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  pagamento: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  editButton: {
    backgroundColor: '#4B7BE5',
    padding: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  editText: { 
    color: '#fff', 
    fontWeight: '500' 
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#0D47A1',
    borderRadius: 28,
    padding: 14,
    elevation: 4,
  },
  deleteButton: {
    backgroundColor: '#E54848',
    padding: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  row: { 
    flexDirection: 'row', 
    marginTop: 8, 
    alignSelf: 'flex-end' 
  },
});

export default IngressosScreen;