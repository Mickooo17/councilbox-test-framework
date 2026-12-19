import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load .env file (ignored by git)
dotenv.config({ path: path.join(__dirname, '.env') });

export interface EnvUserConfig {
    username: string;
    password: string;
}

export interface DefaultParticipantConfig {
    dni: string;
    idCardType: string;
    name: string;
    surname: string;
    phone: string;
    email: string;
    zipcode: string;
    country?: string;
    prefix?: string;
}

export interface EnvDefaultsConfig {
    companyId: number;
    procedureId: number;
    procedureTitle: string;
    participant: DefaultParticipantConfig;
}

export interface EnvConfig {
    baseUrl: string;
    defaults: EnvDefaultsConfig;
    users: {
        admin: EnvUserConfig;
        adminProfessional: EnvUserConfig;
        superadmin: EnvUserConfig;
    };
}

const env = (process.env.TEST_ENV || 'staging').trim();
const configPath = path.join(__dirname, 'Application.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

if (!config[env]) {
    throw new Error(`Environment '${env}' not found in Application.json`);
}

const envUpper = env.toUpperCase();

// Inject passwords from environment variables
const envConfig: EnvConfig = config[env];
envConfig.users.admin.password = (process.env[`${envUpper}_ADMIN_PASSWORD`] || '').trim();
envConfig.users.adminProfessional.password = (process.env[`${envUpper}_ADMIN_PROFESSIONAL_PASSWORD`] || '').trim();
envConfig.users.superadmin.password = (process.env[`${envUpper}_SUPERADMIN_PASSWORD`] || '').trim();

// Export selected environment config for use in tests and helpers
export default envConfig;
