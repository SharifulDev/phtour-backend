import { Role } from "../users/users.interface";

export interface IJwtPayload {
    id: string;
    email: string;
    role: Role;
  }