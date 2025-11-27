import { DrawerScreenProps } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'EditIngresso'>;

const EditIngressoScreen = ({ route, navigation }: Props) => {
  const { ingresso } = route.params;
  const [preco, setPreco] = useState(String(ingresso.preco));
  const [tipo, setTipo] = useState(ingresso.tipo);
  const [sessao, setSessao] = useState(String(ingresso.sessao)); 
  const [cliente, setCliente] = useState(String(ingresso.cliente)); 
  const [pagamento, setPagamento] = useState(String(ingresso.pagamento)); 
  const [saving, setSaving] = useState(false);

  const [sessoes, setSessoes] = useState<any[]>([]);
  const [loadingSessoes, setLoadingSessoes] = useState(true);
  
  const [clientes, setClientes] = useState<any[]>([]);
  const [loadingClientes, setLoadingClientes] = useState(true);

  const [pagamentos, setPagamentos] = useState<any[]>([]);
  const [loadingPagamentos, setLoadingPagamentos] = useState(true);

  useEffect(() => {
    setPreco(String(ingresso.preco));
    setTipo(ingresso.tipo);
    setSessao(String(ingresso.sessao));
    setCliente(String(ingresso.cliente));
    setPagamento(String(ingresso.pagamento));
  }, [ingresso]);  

       useEffect(() => {
        const fetchSessoes = async () => {
          try {
            const res = await fetch('http://localhost:8000/sessoes/');
            const data = await res.json();
            setSessoes(data);
            if (data.length > 0) {
              setSessao(String(data[0].id));
            }
          } catch (err) {
            console.log("Erro ao buscar sessões:", err);
          } finally {
            setLoadingSessoes(false);
          }
        };
    
        fetchSessoes();
      }, []);
  
      useEffect(() => {
        const fetchClientes = async () => {
          try {
            const res = await fetch('http://localhost:8000/clientes/');
            const data = await res.json();
            setClientes(data);
            if (data.length > 0) {
              setCliente(String(data[0].id));
            }
          } catch (err) {
            console.log("Erro ao buscar clientes:", err);
          } finally {
            setLoadingClientes(false);
          }
        };
    
        fetchClientes();
    }, []);
  
      useEffect(() => {
        const fetchPagamentos = async () => {
          try {
            const res = await fetch('http://localhost:8000/pagamentos/');
            const data = await res.json();
            setPagamentos(data);
            if (data.length > 0) {
              setPagamento(String(data[0].id));
            }
          } catch (err) {
            console.log("Erro ao buscar pagametnos:", err);
          } finally {
            setLoadingPagamentos(false);
          }
        };
    
        fetchPagamentos();
    }, []);

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(
      `http://localhost:8000/ingressos/${ingresso.id}/`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preco: parseFloat(preco).toFixed(2), tipo, sessao: parseInt(sessao), cliente: parseInt(cliente), pagamento: parseInt(pagamento)}),
      }
    );
    navigation.navigate('Ingressos');        
    setSaving(false);  
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Preço</Text>
      <TextInput
        value={preco}
        onChangeText={setPreco}
        keyboardType='decimal-pad'
        style={styles.input}
      />
      <Text style={styles.label}>Tipo: </Text>
      <Picker
        selectedValue={tipo}
        onValueChange={(value) => setTipo(value)}
        >
        <Picker.Item label="Selecione o tipo de ingresso..." value="" />
        <Picker.Item label="Inteira" value="inteira" />
        <Picker.Item label="Meia — Estudante" value="meia_estudante" />
        <Picker.Item label="Meia — PCD" value="meia_pcd" />
        <Picker.Item label="Promocional" value="promocional" />
        <Picker.Item label="Infantil" value="infantil" />
        <Picker.Item label="Cortesia" value="cortesia" />
      </Picker>
      <Text style={styles.label}>Sessão</Text>
      <Picker
        selectedValue={sessao}
        onValueChange={setSessao}
        style={styles.input}
        >
        {sessoes.map(sessao => (
            <Picker.Item key={sessao.id} label={sessao.id} value={String(sessao.id)} />
        ))}
      </Picker>
      <Text style={styles.label}>Cliente</Text>
      <Picker
        selectedValue={cliente}
        onValueChange={setCliente}
        style={styles.input}
        >
        {clientes.map(cliente => (
            <Picker.Item key={cliente.id} label={cliente.nome} value={String(cliente.id)} />
        ))}
      </Picker>
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Ingressos')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: '#fff' 
  },
  label: { 
    fontWeight: 'bold', 
    marginTop: 12, 
    marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});

export default EditIngressoScreen;