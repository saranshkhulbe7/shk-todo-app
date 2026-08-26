import type { StatusCode } from "hono/utils/http-status";

class ApiResponse<T = unknown> {
  statusCode: StatusCode;
  data: T;
  message: string;
  success: boolean;

  constructor(statusCode: StatusCode, data: T, message: string = "Success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

export { ApiResponse };
