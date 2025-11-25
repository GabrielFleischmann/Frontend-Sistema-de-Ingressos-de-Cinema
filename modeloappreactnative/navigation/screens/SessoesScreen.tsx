import { Ionicons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Sessoes'>;

export type Sessao = {
  id: number;
  horario_de_inicio: string;
  tipo_de_exibicao: string;
  sala: number;
  filme : number;
};

const SessoesScreen = ({ navigation }: Props) => {

  const [sessoes, setSessoes] = useState<Sessao[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSessoes = async () => {
    setLoading(true);
    const response = await fetch('http://localhost:8000/sessoes/');
    const data = await response.json();
    setSessoes(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchSessoes();
    }, [])
  );

  const handleDelete = async (id: number) => {
    const res = await fetch(`http://localhost:8000/sessoes/${id}/`, {
      method: 'DELETE',
    });
    setSessoes(prev => prev.filter(c => c.id !== id));
  };

  const renderItem = ({ item }: { item: Sessao }) => (
    <View style={styles.card}>
        <Text style={styles.horario_de_inicio}>Horário de Início: {item.horario_de_inicio}</Text>
        <Text style={styles.tipo_de_exibicao}>Tipo de Exibição: {item.tipo_de_exibicao}</Text>
        <Text style={styles.sala}>Sala (ID): {item.sala}</Text>
        <Text style={styles.filme}>Filme (ID): {item.filme}</Text>
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditSessao', { sessao: item })}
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
      <Text style={styles.title}>Sessões</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <FlatList
          data={sessoes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('CreateSessao')}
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
  horario_de_inicio: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  tipo_de_exibicao: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  sala: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  filme: {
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

export default SessoesScreen;