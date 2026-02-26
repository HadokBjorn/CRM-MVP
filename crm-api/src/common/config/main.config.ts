import { registerAs } from '@nestjs/config';

export default registerAs('main', () => ({
  baseUrl: process.env.BASE_URL,
  fullUrl: process.env.FULL_URL,
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  chatbotBaseUrl: process.env.CHATBOT_BASE_URL!,
}));
