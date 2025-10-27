import bcrypt from "bcryptjs";

// كلمة المرور اللي تريد تشفيرها
const passwordPlain = "123456";

// توليد كلمة المرور المشفرة
const hashedPassword = bcrypt.hashSync(passwordPlain, 10);

console.log("Hashed password:", hashedPassword);
