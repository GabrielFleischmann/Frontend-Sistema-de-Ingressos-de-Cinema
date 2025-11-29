# Frontend – Sistema de Ingressos de Cinema

Aplicativo em React Native para consumo da API do backend do sistema de ingressos de cinema, de Avaliação na disciplina de Sistemas Distribuídos e Mobile..

## Tecnologias
- React Native
- Fetch

## Instalação
```
npm install
```

## Executar
```
npx react-native run-android
# ou
npx react-native run-ios
# ou
npm start
```

## Configuração
```
API_BASE_URL=https://seu-backend-url/api
```

## Estrutura básica
- `/navigations` - Pasta Principal de Navegação
- `/screens` – Telas (lista de filmes, sessões, assentos, pagamento, etc.)
- `/navigations/DrawerNavigator.tsx` - Arquivo do menu lateral com o roteamento de telas

## Observações
- Layout responsivo e fluido
- App consome diretamente a **API Django**.
