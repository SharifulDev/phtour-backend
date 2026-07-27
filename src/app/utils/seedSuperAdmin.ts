import bcrypt from "bcrypt";
import { configEnviroment } from "../../config/env";
import { IUser, Role } from "../modules/users/users.interface";
import { User } from "../modules/users/users.model";

export const seedSuperAdmin = async (): Promise<void> => {
  try {
    const { NAME, EMAIL, PASSWORD } = configEnviroment;

    // Validate environment variables
    if (!NAME || !EMAIL || !PASSWORD) {
      throw new Error("Super admin credentials are missing in environment variables.");
    }

    // Check if a Super Admin already exists
    const existingSuperAdmin = await User.findOne({
      role: Role.SUPER_ADMIN,
    });

    if (existingSuperAdmin) {
      console.info("Super Admin already exists.");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(PASSWORD.toString(), 10);

    // Super Admin object
    const superAdmin: Partial<IUser> = {
      name: NAME,
      email: EMAIL,
      password: hashedPassword,
      role: Role.SUPER_ADMIN,
      auths: [
        {
          provider: "credential",
          providerId: EMAIL,
        },
      ],
    };

    // Save
    await User.create(superAdmin);

    console.info("✅ Super Admin seeded successfully.");
  } catch (error) {
    console.error("❌ Failed to seed Super Admin:", error);
  }
};