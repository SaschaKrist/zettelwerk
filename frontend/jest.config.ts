import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  verbose: true,
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.jest.json' }],
  },
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@components/(.*)$': '<rootDir>/app/components/$1',
    '^@hooks/(.*)$': '<rootDir>/app/hooks/$1',
    '^@constants/(.*)$': '<rootDir>/app/constants/$1',
    '^@routes/(.*)$': '<rootDir>/app/routes/$1',
    '^@typins/(.*)$': '<rootDir>/app/types/$1',
    '^~/(.*)$': '<rootDir>/app/$1'
  }
};

export default config;
