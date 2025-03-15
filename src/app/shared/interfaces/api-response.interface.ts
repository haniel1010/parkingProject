export interface ApiResponse<T = any> {
  data: T;
  isSuccess: boolean;
  statusCode: string;
  message: string;
} 