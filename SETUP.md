# DevFix CRM — Guia de Configuração Firebase

## 1. Criar projeto no Firebase

1. Acesse https://console.firebase.google.com
2. Clique em **"Add project"** → dê um nome (ex: `devfix-crm`)
3. Desative o Google Analytics se quiser (opcional)
4. Clique em **"Create project"**

---

## 2. Ativar Authentication

1. No menu lateral: **Build → Authentication**
2. Clique em **"Get started"**
3. Em **Sign-in method**, habilite **Email/Password**
4. Clique em **"Save"**

### Criar usuários da equipe

Na aba **Users**, clique em **"Add user"** e cadastre cada pessoa:
- E-mail: `joao@suaempresa.com`
- Senha: (defina uma senha segura)

Repita para cada membro da equipe.

---

## 3. Criar o Firestore Database

1. No menu lateral: **Build → Firestore Database**
2. Clique em **"Create database"**
3. Escolha **"Start in production mode"**
4. Selecione a região mais próxima (ex: `southamerica-east1` para São Paulo)

### Regras de segurança do Firestore

No Firestore, vá em **Rules** e cole:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Apenas usuários autenticados podem ler e escrever
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Clique em **Publish**.

---

## 4. Obter credenciais do app

1. No menu lateral: **Project Settings** (ícone de engrenagem)
2. Role até **"Your apps"** → clique em **"</>"** (Web app)
3. Registre o app (dê qualquer nome)
4. Copie o objeto `firebaseConfig`

---

## 5. Configurar variáveis de ambiente

Na raiz do projeto, crie o arquivo **`.env.local`** baseado no `.env.local.example`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=devfix-crm.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=devfix-crm
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=devfix-crm.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc...
```

> ⚠️ Nunca suba o `.env.local` para o Git. Ele já está no `.gitignore`.

---

## 6. Instalar dependências e rodar

```bash
pnpm install
pnpm dev
```

Abra http://localhost:3000 e faça login com um dos usuários cadastrados no Firebase.

---

## 7. Arquivos modificados nesta migração

| Arquivo | O que mudou |
|---|---|
| `lib/firebase.ts` | **NOVO** — inicializa o Firebase |
| `lib/auth-context.tsx` | **NOVO** — contexto de autenticação |
| `lib/types.ts` | IDs agora são `string` (Firestore doc IDs) |
| `lib/store.ts` | Migrado de `localStorage` → Firestore em tempo real |
| `components/login-screen.tsx` | Login com e-mail/senha real via Firebase Auth |
| `app/layout.tsx` | Adicionado `<AuthProvider>` |
| `app/page.tsx` | Usa `useAuth()` em vez de estado local |
| `package.json` | Adicionado `"firebase": "^11.0.0"` |

---

## Observações importantes

- **IDs**: Os IDs eram `number` (1, 2, 3...) e agora são `string` (ex: `"aB3xK9..."`). Se você tiver dados no `localStorage`, precisará recadastrá-los ou escrever um script de migração.
- **Tempo real**: O Firestore usa listeners em tempo real (`onSnapshot`), então mudanças feitas por qualquer usuário aparecem instantaneamente para todos.
- **Plano gratuito (Spark)**: 1GB de armazenamento, 50k leituras/dia e 20k escritas/dia — mais do que suficiente para uso interno de uma equipe pequena.
