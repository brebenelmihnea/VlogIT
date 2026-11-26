import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>') || uri.includes('<password>') || uri.includes('<cluster-url>')) {
    console.error(
      '\n[MongoDB] Credentialele nu sunt configurate!\n' +
      'Editeaza fisierul backend/.env si pune connection string-ul tau din MongoDB Atlas in MONGODB_URI.\n'
    );
    return false;
  }

  try {
    const hasDbNameInPath = /mongodb(\+srv)?:\/\/[^/]+\/[^?]+/.test(uri);
    const conn = await mongoose.connect(uri, hasDbNameInPath ? {} : { dbName: 'vlogit' });
    console.log(`[MongoDB] Conectat cu succes la Atlas: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (err) {
    console.error('[MongoDB] Eroare la conectare:', err.message);
    console.error(
      '[MongoDB] Verifica in backend/.env user-ul, parola (URL-encoded daca are caractere speciale) si Network Access (IP Whitelist) in MongoDB Atlas.'
    );
    return false;
  }
}
