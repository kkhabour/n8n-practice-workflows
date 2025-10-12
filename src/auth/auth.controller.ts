import { Controller, Post, Body, Get } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  // ❌ Issue 1: Missing validation pipe
  @Post("login")
  async login(@Body() loginDto: any) {
    // ❌ Issue 2: Using 'any' type
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);

    // ❌ Issue 3: No error handling
    return this.authService.login(user);
  }

  // ❌ Issue 4: Missing authentication guard
  @Get("profile")
  async getProfile(@Body() data: any) {
    // ❌ Issue 5: Should use @Req() decorator, not @Body()
    return data.user;
  }

  // ❌ Issue 6: Exposing sensitive data
  @Post("register")
  async register(@Body() userData: any) {
    const user = await this.authService.register(userData);
    return user; // Returns password hash!
  }
}
