import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';

async function seedAdmin() {
  const connected = await connectDB();
  if (!connected) process.exit(1);

  const email = process.env.ADMIN_EMAIL || 'admin@vlogit.ro';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const fullName = process.env.ADMIN_NAME || 'SefuLaVloguri';

  let admin = await User.findOne({ email });
  if (admin) {
    admin.role = 'admin';
    await admin.save();
    console.log(`[Seed] Contul ${email} este deja admin.`);
  } else {
    admin = await User.create({
      fullName,
      email,
      phone: '0744 999 000',
      password,
      role: 'admin',
      subscribers: 9999,
    });
    console.log(`[Seed] Cont admin creat: ${email} / ${password}`);
  }

  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error('[Seed] Eroare:', err);
  process.exit(1);
});
