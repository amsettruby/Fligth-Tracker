import { Colors, ConsoleConfig, ConsoleLogger } from "@fluxbot/better-console";

const config = new ConsoleConfig();
const log = new ConsoleLogger(config);

export { log, Colors };
