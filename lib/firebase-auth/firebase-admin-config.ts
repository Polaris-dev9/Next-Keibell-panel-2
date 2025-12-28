import {cert, getApps, initializeApp} from 'firebase-admin/app';

// Validar que todas las variables de entorno requeridas estén presentes
if (
  !process.env.NEXT_PRIVATE_FIREBASE_PROJECT_ID ||
  !process.env.NEXT_PRIVATE_FIREBASE_PRIVATE_KEY ||
  !process.env.NEXT_PRIVATE_FIREBASE_CLIENT_EMAIL
) {
  throw new Error('Faltan variables de entorno necesarias para Firebase Admin');
}

// Decodificar la private key si está en base64, o usar directamente si ya está en formato PEM
let privateKey = process.env.NEXT_PRIVATE_FIREBASE_PRIVATE_KEY;

// Remover comillas si están presentes
privateKey = privateKey.replace(/^["']|["']$/g, '');

// Verificar si la clave está en base64 (comienza con caracteres base64 típicos)
// Si comienza con "LS0t" (base64 de "-----") o no contiene "BEGIN", probablemente está en base64
if (privateKey.startsWith('LS0t') || !privateKey.includes('BEGIN')) {
  try {
    // Decodificar desde base64
    privateKey = Buffer.from(privateKey, 'base64').toString('utf-8');
  } catch (error) {
    // Si falla la decodificación, asumir que ya está en formato PEM
    console.warn('No se pudo decodificar la clave como base64, usando formato original');
  }
}

// Reemplazar \n escapados con saltos de línea reales
privateKey = privateKey.replace(/\\n/g, '\n');

// Configurar las credenciales usando cert()
const firebaseAdminConfig = {
  credential: cert({
    projectId: process.env.NEXT_PRIVATE_FIREBASE_PROJECT_ID,
    clientEmail: process.env.NEXT_PRIVATE_FIREBASE_CLIENT_EMAIL,
    privateKey: privateKey,
  }),
};

export function initFirebaseApp() {
  // Inicializar la app solo si no existe una instancia previa
  if (getApps().length === 0) {
    initializeApp(firebaseAdminConfig);
  }
}
