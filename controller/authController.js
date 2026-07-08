
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const prisma = new PrismaClient();

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await prisma.user.findUnique({where:{username },
    });

    if (existingUser) {
      return res.json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,password: hashedPassword
      },
    });

    res.json(user);
  } catch (error) {
    console.log("Registration error:", error);
    res.json({ error: "Registration failed" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("Login body:", req.body);

    if (!username || !password) {
      return res.status(400).json({ error: "Credentials required" });
    }

    const user = await prisma.user.findUnique({where: { username },
    });

    if (!user) {
      return res.json({ error: "User not found" });
    }

    if (user.accountLockedUntil && user.accountLockedUntil > new Date()) {
      return res.json({error: `Account locked. Try again after ${user.accountLockedUntil}`,
      });
    }

    console.log("User:", user);

    
    const isMatch = await bcrypt.compare(password, user.password);

    console.log("Password match:", isMatch);

    if (!isMatch) {
      await prisma.loginAttempt.create({
        data: {
          userId: user.id,
        },
      });
    
      const twelveHoursAgo = new Date(Date.now() - 12 * 60 * 60 * 1000);
    
      const count = await prisma.loginAttempt.count({
        where: {userId: user.id,
          timestamp: {gte: twelveHoursAgo,},},});
    
      if (count >= 5) {
        const unlockTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
    
        await prisma.user.update({
          where: {id: user.id,
          },data: {accountLockedUntil: unlockTime,
          },
        });
    
        return res.json({error: `Account locked. Try again after ${unlockTime}`,
        });
      }
    
      return res.json({
        error: "Wrong password",
      });
    }
    await prisma.loginAttempt.deleteMany({
      where: {
          userId: user.id
      }
  });

    const token = jwt.sign(
      {
        userId: user.id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });

  } catch (error) {
    console.log("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
};