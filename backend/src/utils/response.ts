export class ApiResponse {
  statusCode: number;
  message: string;
  data?: any;
  errors?: any;

  constructor(statusCode: number, message: string, data?: any, errors?: any) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.errors = errors;
  }
}

export const successResponse = (statusCode: number, message: string, data?: any): ApiResponse => {
  return new ApiResponse(statusCode, message, data);
};

export const errorResponse = (statusCode: number, message: string, errors?: any): ApiResponse => {
  return new ApiResponse(statusCode, message, undefined, errors);
};
