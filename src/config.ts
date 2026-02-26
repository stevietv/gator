import fs from "fs";
import os from  "os";
import path from "path";

type Config = {
    dbUrl: string;
    currentUserName: string;
};

export function setUser(user: string): void {
    const config = readConfig();
    config.currentUserName = user;
    writeConfig(config)
}

export function readConfig(): Config {
    const data = fs.readFileSync(getConfigFilePath(), 'utf-8');
    const rawConfig = JSON.parse(data);
    return validateConfig(rawConfig);
}

function writeConfig(config: Config): void {
    const rawConfig = {
        db_url: config.dbUrl,
        current_user_name: config.currentUserName
    };
    const data = JSON.stringify(rawConfig, null, 2);
    fs.writeFileSync(getConfigFilePath(), data, 'utf-8');
}

function getConfigFilePath(): string {
    const configFilePath = path.join(os.homedir(), '.gatorconfig.json');
    return configFilePath;
}

function validateConfig(rawConfig: any): Config {
    if (!rawConfig.db_url || typeof rawConfig.db_url !== "string") {
        throw new Error("db_url is required in the config file");
    }
    if (!rawConfig.current_user_name || typeof rawConfig.current_user_name !== "string") {
        throw new Error("current_user_name is required in the config file");
    }
    
    const config: Config = {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name
    }
    
    return config;
}