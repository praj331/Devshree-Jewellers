import { sendSuccess } from '../utils/apiResponse.js';

export const getHealth = (req, res) => {
  return sendSuccess(res, {
    message: 'Devshree Jewellers API service is operational',
    data: {
      status: 'healthy',
      service: 'devshree-jewellers-backend',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    },
    statusCode: 200,
  });
};
