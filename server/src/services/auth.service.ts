import type { PrismaClient } from "../../generated/prisma/client";
import { ApiError } from "../handlers/api-error";
import type { SessionService } from "./session.service";

type Credentials = {
  email: string;
  password: string;
};

export type SafeUser = {
  id: number;
  email: string;
};

export class AuthService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly session: SessionService,
  ) {}

  async signup(input: Credentials): Promise<{ user: SafeUser; sessionId: string }> {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new ApiError(409, "Email already exists");
    }

    const user = await this.prisma.user.create({
      data: {
        email: input.email,
        passwordHash: await Bun.password.hash(input.password),
      },
      select: {
        id: true,
        email: true,
      },
    });

    return {
      user,
      sessionId: await this.session.createSession(user.id),
    };
  }

  async login(input: Credentials): Promise<{ user: SafeUser; sessionId: string }> {
    const user = await this.prisma.user.findUnique({
      where: { email: input.email },
      select: {
        id: true,
        email: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    const passwordMatches = await Bun.password.verify(
      input.password,
      user.passwordHash,
    );
    if (!passwordMatches) {
      throw new ApiError(401, "Invalid email or password");
    }

    return {
      user: {
        id: user.id,
        email: user.email,
      },
      sessionId: await this.session.createSession(user.id),
    };
  }

  async getUserById(id: number): Promise<SafeUser> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
      },
    });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }
}
