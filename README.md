# 📱 Comprar App - Lista de Compras

Um aplicativo de lista de compras moderno e intuitivo desenvolvido com **React Native** e **Expo**, seguindo fielmente o protótipo de design da comunidade Figma.

## 🎨 Design & Protótipo

Este projeto foi desenvolvido seguindo o protótipo disponível em:

- **[Figma - Comprar app Community](https://www.figma.com/design/AOxsoT7jcQYTUNTqDARTlN/Comprar-app--Community-?node-id=3-376&p=f&t=oPqsPbxsHRlYhKrw-0)**

O design foi cuidadosamente implementado para garantir uma experiência de usuário consistente com a proposta visual original.

## ✨ Funcionalidades

- ✅ **Adicionar itens** à lista de compras
- ✅ **Filtrar itens** por status (Pendentes e Concluídos)
- ✅ **Marcar itens como concluídos** ou voltar ao status pendente
- ✅ **Deletar itens** da lista
- ✅ **Persistência de dados** usando AsyncStorage
- ✅ **Interface responsiva** e amigável

## 🛠️ Tecnologias Utilizadas

| Tecnologia   | Versão   | Descrição                                                           |
| ------------ | -------- | ------------------------------------------------------------------- |
| React Native | 0.81.5   | Framework para desenvolvimento mobile cross-platform                |
| Expo         | ~54.0.25 | Plataforma para desenvolvimento e distribuição de apps React Native |
| TypeScript   | ~5.9.2   | Tipagem estática para JavaScript                                    |
| React        | 19.1.0   | Biblioteca de interface de usuário                                  |
| AsyncStorage | 2.2.0    | Persistência de dados local                                         |
| Lucide Icons | ^0.554.0 | Biblioteca de ícones para React Native                              |

## 📂 Estrutura do Projeto

```
lista-de-compras-app/
├── src/
│   ├── app/
│   │   └── Home/                 # Tela principal da aplicação
│   │       ├── index.tsx         # Lógica da tela
│   │       └── styles.ts         # Estilos da tela
│   ├── components/               # Componentes reutilizáveis
│   │   ├── Button/               # Componente de botão
│   │   ├── Filter/               # Componente de filtro
│   │   ├── Input/                # Componente de entrada
│   │   ├── Item/                 # Componente de item da lista
│   │   └── StatusIcon/           # Componente de ícone de status
│   ├── storage/
│   │   └── itemsStorage.ts       # Gerenciamento de persistência de dados
│   ├── types/
│   │   └── FilterStatus.ts       # Tipos e enums
│   └── assets/                   # Imagens e recursos
├── assets/                       # Ícones e splash screens
├── app.json                      # Configuração Expo
├── package.json                  # Dependências do projeto
├── tsconfig.json                 # Configuração TypeScript
└── README.md                     # Este arquivo
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Expo CLI instalado globalmente

### Instalação

```bash
# Clone o repositório
git clone <seu-repositorio>

# Entre no diretório do projeto
cd lista-de-compras-app

# Instale as dependências
npm install
# ou
yarn install
```

### Executar a Aplicação

```bash
# Inicia o servidor Expo
npm start
# ou
yarn start
```

Após executar o comando acima, você pode:

- **iOS**: Pressione `i` no terminal ou escaneie o QR code com o Câmera do iPhone
- **Android**: Pressione `a` no terminal ou escaneie o QR code com o Expo Go
- **Web**: Pressione `w` no terminal para abrir no navegador

### Comandos Disponíveis

```bash
npm start    # Inicia o servidor Expo
npm run ios  # Inicia no simulador iOS
npm run android  # Inicia no emulador Android
npm run web  # Inicia na web
```

## 📋 Fluxo da Aplicação

1. **Tela Inicial (Home)**

   - Exibe a lista de compras
   - Campo de entrada para adicionar novos itens
   - Filtro para alternar entre itens pendentes e concluídos

2. **Adicionar Item**

   - Digite o nome do item
   - Clique no botão "Adicionar"
   - O item aparece na lista como pendente

3. **Gerenciar Itens**

   - Toque no item para marcar como concluído/pendente
   - Deslize ou use o botão para deletar o item
   - Use o filtro para visualizar apenas pendentes ou concluídos

4. **Persistência**
   - Todos os itens são salvos automaticamente no AsyncStorage
   - Os dados persistem mesmo após fechar o app

## 🎯 Tipos de Dados

### FilterStatus

```typescript
enum FilterStatus {
  PENDING = "PENDING", // Itens pendentes
  DONE = "DONE", // Itens concluídos
}
```

### ItemStorage

```typescript
interface ItemStorage {
  id: string;
  description: string;
  status: FilterStatus;
}
```

## 🛠️ Desenvolvimento

### Estrutura de Componentes

O projeto utiliza uma arquitetura de componentes reutilizáveis:

- **Button**: Componente de botão customizável
- **Input**: Campo de entrada de texto
- **Filter**: Seletor de filtro (Pendente/Concluído)
- **Item**: Card do item da lista
- **StatusIcon**: Ícone de status do item

### Storage

O gerenciamento de dados é centralizado em `itemsStorage.ts`, que fornece:

- `add()`: Adicionar novo item
- `update()`: Atualizar status do item
- `remove()`: Deletar item
- `getByStatus()`: Obter itens filtrados por status

## 📱 Compatibilidade

- ✅ iOS 13+
- ✅ Android 5.0+
- ✅ Web browsers modernos

## 📝 Licença

Este projeto é de código aberto e disponível para uso educacional.

## 👨‍💻 Autor

Desenvolvido durante o bootcamp Rocketseat

---

**Aproveite sua experiência com o Comprar App! 🛒**
