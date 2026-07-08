import 'dotenv/config';
import { jest } from '@jest/globals';

jest.mock('../src/config/redis.js', () => {
  return {
    __esModule: true,
    default: {
      connect: jest.fn().mockResolvedValue(),
      on: jest.fn(),
      get: jest.fn().mockResolvedValue(null),
      set: jest.fn().mockResolvedValue('OK'),
      setEx: jest.fn().mockResolvedValue('OK'),
      del: jest.fn().mockResolvedValue(1),
      quit: jest.fn().mockResolvedValue(),
      ping: jest.fn().mockResolvedValue('PONG')
    }
  };
});

// No setup needed since we're using the existing server and database
// this is CI CD test
