import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from './screens/HomeScreen';
//Cinemas
import CinemasScreen, { Cinema } from './screens/CinemasScreen';
import CreateCinemaScreen from './screens/CreateCinemaScreen';
import EditCinemaScreen from './screens/EditCinemaScreen';
//Salas
import SalasScreen, { Sala } from './screens/SalasScreen';
import CreateSalaScreen from './screens/CreateSalaScreen';
import EditSalaScreen from './screens/EditSalaScreen';
//Generos
import GenerosScreen, { Genero } from './screens/GenerosScreen';
import CreateGeneroScreen from './screens/CreateGeneroScreen';
import EditGeneroScreen from './screens/EditGeneroScreen';
//Filmes
import FilmesScreen, { Filme } from './screens/FilmesScreen';
import CreateFilmeScreen from './screens/CreateFilmeScreen';
import EditFilmeScreen from './screens/EditFilmeScreen';
//Sessões
import SessoesScreen, { Sessao } from './screens/SessoesScreen';
import CreateSessaoScreen from './screens/CreateSessaoScreen';
import EditSessaoScreen from './screens/EditSessaoScreen';
//Clientes
import ClientesScreen, { Cliente } from './screens/ClientesScreen';
import CreateClienteScreen from './screens/CreateClienteScreen';
import EditClienteScreen from './screens/EditClienteScreen';
//Avaliações
import AvaliacoesScreen, { Avaliacao } from './screens/AvaliacoesScreen';
import CreateAvaliacaoScreen from './screens/CreateAvaliacaoScreen';
import EditAvaliacaoScreen from './screens/EditAvaliacaoScreen';
//Pagamentos
import PagamentosScreen, { Pagamento } from './screens/PagamentosScreen';
import CreatePagamentoScreen from './screens/CreatePagamentoScreen';
import EditPagamentoScreen from './screens/EditPagamentoScreen';
//Ingressos
import IngressosScreen, { Ingresso } from './screens/IngressosScreen';
import CreateIngressoScreen from './screens/CreateIngressoScreen';
import EditIngressoScreen from './screens/EditIngressoScreen';

export type DrawerParamList = {
  Home: undefined;
  Cinemas: undefined;
  CreateCinema: undefined; 
  EditCinema: { cinema: Cinema };
  Salas: undefined;
  CreateSala: undefined; 
  EditSala: { sala: Sala };
  Generos: undefined;
  CreateGenero: undefined; 
  EditGenero: { genero: Genero };
  Filmes: undefined;
  CreateFilme: undefined; 
  EditFilme: { filme: Filme };
  Sessoes: undefined;
  CreateSessao: undefined; 
  EditSessao: { sessao: Sessao };
  Clientes: undefined;
  CreateCliente: undefined; 
  EditCliente: { cliente: Cliente };
  Avaliacoes: undefined;
  CreateAvaliacao: undefined; 
  EditAvaliacao: { avaliacao: Avaliacao };
  Pagamentos: undefined;
  CreatePagamento: undefined; 
  EditPagamento: { pagamento: Pagamento };
  Ingressos: undefined;
  CreateIngresso: undefined; 
  EditIngresso: { ingresso: Ingresso };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerNavigator = () => (
  <Drawer.Navigator
    initialRouteName="Home"
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={{
      drawerActiveTintColor: '#4B7BE5',
      drawerLabelStyle: { marginLeft: 0, fontSize: 16 },
      drawerStyle: { backgroundColor: '#fff', width: 250 },
      headerStyle: { backgroundColor: '#4B7BE5' },
      headerTintColor: '#fff',
    }}
  >
    <Drawer.Screen
      name="Home"
      component={HomeScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        title: 'Início',
      }} />
    <Drawer.Screen
      name="Cinemas"
      component={CinemasScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="business-outline" size={size} color={color} />,
        title: 'Cinemas',
      }} />
    <Drawer.Screen
      name="CreateCinema"
      component={CreateCinemaScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Cinema' }} />
    <Drawer.Screen
      name="EditCinema"
      component={EditCinemaScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Cinema' }} />
    <Drawer.Screen
      name="Salas"
      component={SalasScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="grid" size={size} color={color} />,
        title: 'Salas',
      }} />
    <Drawer.Screen
      name="CreateSala"
      component={CreateSalaScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Sala' }} />
    <Drawer.Screen
      name="EditSala"
      component={EditSalaScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Sala' }} />
    <Drawer.Screen
      name="Generos"
      component={GenerosScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="albums" size={size} color={color} />,
        title: 'Gêneros',
      }} />
    <Drawer.Screen
      name="CreateGenero"
      component={CreateGeneroScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Gênero' }} />
    <Drawer.Screen
      name="EditGenero"
      component={EditGeneroScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Gênero' }} />
    <Drawer.Screen
      name="Filmes"
      component={FilmesScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="film-outline" size={size} color={color} />,
        title: 'Filmes',
      }} />
    <Drawer.Screen
      name="CreateFilme"
      component={CreateFilmeScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Filme' }} />
    <Drawer.Screen
      name="EditFilme"
      component={EditFilmeScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Filme' }} />
    <Drawer.Screen
      name="Sessoes"
      component={SessoesScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="bookmarks" size={size} color={color} />,
        title: 'Sessões',
      }} />
    <Drawer.Screen
      name="CreateSessao"
      component={CreateSessaoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Sessao' }} />
    <Drawer.Screen
      name="EditSessao"
      component={EditSessaoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar SessaoN' }} />
    <Drawer.Screen
      name="Clientes"
      component={ClientesScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        title: 'Clientes',
      }} />
    <Drawer.Screen
      name="CreateCliente"
      component={CreateClienteScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Sessao' }} />
    <Drawer.Screen
      name="EditCliente"
      component={EditClienteScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar SessaoN' }} />
    <Drawer.Screen
      name="Avaliacoes"
      component={AvaliacoesScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="newspaper-outline" size={size} color={color} />,
        title: 'Avaliações',
      }} />
    <Drawer.Screen
      name="CreateAvaliacao"
      component={CreateAvaliacaoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Avaliacao' }} />
    <Drawer.Screen
      name="EditAvaliacao"
      component={EditAvaliacaoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Avaliacao' }} />
  <Drawer.Screen
      name="Pagamentos"
      component={PagamentosScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="card" size={size} color={color} />,
        title: 'Pagamentos',
      }} />
    <Drawer.Screen
      name="CreatePagamento"
      component={CreatePagamentoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Pagamento' }} />
    <Drawer.Screen
      name="EditPagamento"
      component={EditPagamentoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Pagamento' }} />
    <Drawer.Screen
      name="Ingressos"
      component={IngressosScreen}
      options={{
        drawerIcon: ({ color, size }) => <Ionicons name="cash-outline" size={size} color={color} />,
        title: 'Ingressos',
      }} />
    <Drawer.Screen
      name="CreateIngresso"
      component={CreateIngressoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Criar Ingresso' }} />
    <Drawer.Screen
      name="EditIngresso"
      component={EditIngressoScreen}
      options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Ingresso' }} />
  </Drawer.Navigator>
);

export default DrawerNavigator;