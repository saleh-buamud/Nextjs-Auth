import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const users = [
    {
        id: 1,
        email: "admin@example.com",
        password: "$2b$10$hol9UdvRQ0i8Y3gwSex3sORiBc6bNGlBiopOJFq3ohOTKQ4.z9sKK", // كلمة المرور المشفرة الجديدة
    },
];

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        // البحث عن المستخدم
        const user = users.find((u) => u.email === email);
        if (!user)
            return new Response(
                JSON.stringify({ message: "Invalid credentials" }),
                { status: 401 }
            );

        // التحقق من كلمة المرور
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return new Response(
                JSON.stringify({ message: "Invalid credentials" }),
                { status: 401 }
            );

        // إنشاء JWT
        const token = jwt.sign(
            { id: user.id, email: user.email },
            "secret123",
            { expiresIn: "1h" }
        );

        return new Response(JSON.stringify({ token }), { status: 200 });
    } catch (err) {
        console.error(err);
        return new Response(
            JSON.stringify({ message: "Server error" }),
            { status: 500 }
        );
    }
}
