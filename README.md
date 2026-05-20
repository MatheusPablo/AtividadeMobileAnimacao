# 🎯 Arraste o que Eu Gosto / Não Gosto (Papelaria)

Interface interativa onde você arrasta cartões de **utensílios de papelaria** para:
- Coluna da esquerda: **Coisas que NÃO gosto**
- Coluna da direita: **Coisas que GOSTO**

Implementado com **Expo + Gesture Handler + Reanimated (shared values + withSpring)** usando `Gesture.Pan()`.

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- App **Expo Go** atualizado no celular (versão compatível com SDK 54)

### Passos

```bash
# Instalar dependências
npm install

# Iniciar o servidor
npx expo start

# Escanear o QR no Expo Go
```

## 📦 Publicar OTA (Expo Go) e gerar link/QR

Para entregar o **link do QR code do Expo (Over-the-air updates)**, use **EAS Update**:

```bash
# 1) Login (vai abrir/solicitar autenticação)
npx eas login

# 2) Vincular este projeto à SUA conta (cria projectId e configura updates)
npx eas init

# 3) Publicar um update OTA e obter o link/QR
npx eas update --branch main --message "Entrega: drag gosto/não gosto"
```

O comando `eas update` imprime uma URL do update; você pode abrir no navegador para ver o QR.

## ℹ️ Observação sobre versões

O enunciado cita Reanimated 3. Este projeto está em **Expo SDK 54**, que usa **react-native-reanimated 4.x**, mas a implementação usa as mesmas APIs pedidas no enunciado (Shared Values, animated styles, `withSpring()` e `Gesture.Pan()`).

## 🗂️ Estrutura

```
.
├── App.tsx
├── src/
│   ├── data/stationeryItems.ts
│   ├── components/DraggableCard.tsx
│   ├── components/DropZone.tsx
│   ├── screens/DragLikeDislikeScreen.tsx
│   └── types.ts
├── app.json
├── eas.json
└── package.json
```
