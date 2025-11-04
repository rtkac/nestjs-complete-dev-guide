import { Controller, Get } from "@nestjs/common";

@Controller('/app')
export class AppController {
  @Get('some-route')
  getRootRoute() {
    return "Hello, World!";
  }
}